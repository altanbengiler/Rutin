"""Check indexed paths and contents without logging credential values."""
import hashlib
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
wrapper_hashes = {
    'gradlew': '9cbbb4d68ff7fb5211c4d58f598ac9d8664c05fdcd1e5f59b7f2c3ac1ee00af0',
    'gradlew.bat': '0f3ed8f03b50934cb8c48b15a470d5c20a30a5385825e48b55bcc8ea3d8f8e18',
    'gradle/wrapper/gradle-wrapper.jar': '498495120a03b9a6ab5d155f5de3c8f0d986a449153702fb80fc80e134484f17',
    'gradle/wrapper/gradle-wrapper.properties': '40ad196c886842d44adb88e1c64445c55720cf0855fa0c5585f35449e7fc2385',
}
wrappers = {f'{project}/{path}': digest for project in ('android', 'android/storage-test')
            for path, digest in wrapper_hashes.items()}
errors = []
seen = set()
files = git('ls-files','-s','-z').split(b'\0')[:-1]
for entry in files:
    meta, raw = entry.split(b'\t',1)
    mode, oid, stage = meta.decode().split()
    name = raw.decode()
    seen.add(name)
    path = PurePosixPath(name)
    if mode not in ('100644','100755') or stage!='0' or blocked.intersection(path.parts):
        errors.append(name)
        continue
    content = git('cat-file','blob',oid)
    if name in wrappers:
        if hashlib.sha256(content).hexdigest() != wrappers[name]:
            errors.append(name)
        continue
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
errors.extend(sorted(wrappers.keys() - seen))
if errors or not files:
    raise SystemExit('Review required: '+', '.join(errors))
print(len(files),'indexed files checked')
