"""Check indexed paths and contents without logging credential values."""
import re
import subprocess
from pathlib import PurePosixPath

def git(*args):
    return subprocess.check_output(['git', *args])

blocked = {'.git', 'data', 'node_modules', 'build', 'surumler', 'Onizleme', 'backups', '.gradle'}
sensitive = re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|github_pat_[\w]{15,}|gh[pousr]_[\w]{30,}|AKIA[A-Z0-9]{16}|AIza[\w-]{35}|sk-[\w-]{30}|postgres(?:ql)?://[^\s]+@|/User[s]/[^/]+/|192\.168\.\d+\.\d+')
allowed = {'.md','.js','.cjs','.html','.svg','.webmanifest','.gradle','.java','.xml','.yml','.py'}
special = {'.gitignore','.env.example','package.json','package-lock.json','android/gradle.properties'}
screens = {'docs/screenshots/phone'+suffix+'.png' for suffix in ('','-profile','-stats')}
errors = []
files = git('ls-files','-s','-z').split(b'\0')[:-1]
for entry in files:
    meta, raw = entry.split(b'\t',1)
    mode, oid, stage = meta.decode().split()
    name = raw.decode()
    path = PurePosixPath(name)
    if mode not in ('100644','100755') or stage!='0' or blocked.intersection(path.parts):
        errors.append(name)
        continue
    content = git('cat-file','blob',oid)
    if name in screens:
        if not content.startswith(b'\x89PNG\r\n\x1a\n'):
            errors.append(name)
        continue
    if path.suffix not in allowed and name not in special:
        errors.append(name)
    if sensitive.search(content) or b'\0' in content:
        errors.append(name)
    if name=='.env.example' and re.search(rb'(?m)^(?:ADMIN_PASSWORD|DATABASE_URL|SMTP_URL|MAIL_FROM|PUBLIC_URL)=.+',content):
        errors.append(name)
if errors or not files:
    raise SystemExit('Review required: '+', '.join(errors))
print(len(files),'indexed files checked')
