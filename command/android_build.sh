# rm -rf ../www
# rm -rf ../android
# npm install @capacitor/android
# npx cap add android
npx npm run build
npx cap sync
npx cap open android
#cd /opt/android-studio/bin/ && ./studio.sh
