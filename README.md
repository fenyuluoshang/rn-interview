# 面试项目0521

这是个Expo RN的聊天app，使用 CodeX 辅助开发

## 项目打包

### ios 虚拟机版本 （正式打包我没有开发者账号，需要花699/年的会费）

npx eas-cli@latest build -p ios --profile ios-simulator (npm run build:ios:simulator)

### android apk

npx eas-cli@latest build -p android --profile android-apk (npm run build:android:apk)

### ios ipa (需要mac os执行)

npx eas-cli@latest build -p ios --local
