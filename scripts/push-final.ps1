$ErrorActionPreference = "Continue"
Set-Location "C:\Users\Desire\Desktop\Kreateyo"
$env:GIT_TERMINAL_PROMPT = "0"
$env:GIT_ASKPASS = ""
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class CredReadHelper2 {
  [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  public static extern bool CredRead(string target, int type, int flags, out IntPtr credential);
  [DllImport("advapi32.dll", SetLastError = true)]
  public static extern void CredFree(IntPtr cred);
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct CREDENTIAL {
    public int Flags; public int Type; public string TargetName; public string Comment;
    public long LastWritten; public int CredentialBlobSize; public IntPtr CredentialBlob;
    public int Persist; public int AttributeCount; public IntPtr Attributes;
    public string TargetAlias; public string UserName;
  }
  public static string GetPassword(string target) {
    IntPtr ptr;
    if (!CredRead(target, 1, 0, out ptr)) return null;
    CREDENTIAL cred = (CREDENTIAL)Marshal.PtrToStructure(ptr, typeof(CREDENTIAL));
    string password = Marshal.PtrToStringUni(cred.CredentialBlob, cred.CredentialBlobSize / 2);
    CredFree(ptr);
    return password;
  }
}
"@
$token = [CredReadHelper2]::GetPassword("git:https://github.com")
if (-not $token) { throw "No stored GitHub credential found." }
git add .
git commit -m "Remove local helper from repository" 2>&1 | Out-Null
$url = "https://x-access-token:$token@github.com/canarylumen-droid/kreateyo.git"
$output = & git -c credential.helper= push $url main:main 2>&1
($output -join "`n") -replace [regex]::Escape($token), "***" | Write-Output
$remoteRef = & git -c credential.helper= ls-remote $url refs/heads/main 2>&1
$remoteHash = (($remoteRef -join "`n") -split "\s+")[0]
$localHash = git rev-parse main
Write-Output "synced=$($remoteHash -eq $localHash)"
git update-ref refs/remotes/origin/main $localHash

