rm -rf ../www
rm -rf ../android
npm install @capacitor/android
npx cap add android
npx capacitor-assets generate --android
npx npm run build
npx cap sync
npx cap open android
# npx cap run android --target=Medium_Phone_API_35
#cd /opt/android-studio/bin/ && ./studio.sh
