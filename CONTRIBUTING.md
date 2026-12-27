# Development

Start with the README setup. Edit personal/src and regenerate the bundle with npm run build. Run npm test before proposing changes. Use synthetic records, include the relevant test result and describe migration behavior.

For private upgrade checks place signed Rutin-Test.apk and Rutin-Android.apk files in the root and their previous versions in surumler/5.0.2. Run node tests/upgrade.cjs 5.0.2 with ANDROID_HOME set. Keep all packages and keys outside version control.
