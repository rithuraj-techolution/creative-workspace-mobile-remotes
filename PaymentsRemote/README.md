# Payments Remote App

React Native Remote Application for Creative Workspace Super App.

Built using:

- React Native 0.85.3
- Re.Pack 5.2.5
- Module Federation V2
- pnpm

This application is dynamically loaded by the Host App at runtime.

---

# Architecture

This repo exposes remote components to the Host App using:

```txt
Module Federation V2
```

Current exposed module:

```js
exposes: {
  './App': './src/PaymentsRemote',
}
```

---

# Requirements

Install:

- Node.js >= 20
- Watchman
- Xcode
- CocoaPods
- pnpm

---

# Install Dependencies

```bash
pnpm install
```

---

# Install iOS Pods

```bash
cd ios
pod install
cd ..
```

---

# Start Remote Dev Server

IMPORTANT:

Remote MUST start before Host.

```bash
pnpm react-native start --port 9001 --reset-cache
```

---

# Run iOS

```bash
pnpm react-native run-ios
```

---

# Module Federation Config

## Remote Name

```js
name: 'payments'
```

---

## Bundle Filename

```js
filename: 'payments.container.bundle'
```

---

## Public Path

```js
publicPath: 'http://localhost:9001/ios/'
```

DO NOT use:

```js
publicPath: 'auto'
```

in React Native.

---

# Shared Dependencies

React and React Native MUST be singletons.

```js
shared: {
  react: {
    singleton: true,
    eager: true,
  },

  'react-native': {
    singleton: true,
    eager: true,
  },
}
```

---

# Disable DTS

```js
dts: false
```

Required for RN MF compatibility.

---

# Required Aliases

```js
alias: {
  '@module-federation/error-codes/browser': path.resolve(
    __dirname,
    'node_modules/@module-federation/error-codes/dist/browser.cjs',
  ),

  '@module-federation/runtime/helpers': path.resolve(
    __dirname,
    'node_modules/@module-federation/runtime/dist/helpers.cjs',
  ),
}
```

---

# Exposing Components

Example:

```js
exposes: {
  './App': './src/PaymentsRemote',
}
```

---

# Remote Entry Example

```tsx
export default function PaymentsRemote() {
  return (
    <View>
      <Text>
        Payments Remote Loaded via Module Federation
      </Text>
    </View>
  );
}
```

---

# Host Consumption

Host loads remote via:

```js
payments:
'payments@http://localhost:9001/ios/payments.container.bundle'
```

---

# Development Workflow

## 1. Start Remote

```bash
pnpm react-native start --port 9001 --reset-cache
```

---

## 2. Start Host

```bash
pnpm react-native start --reset-cache
```

---

## 3. Run Host App

```bash
pnpm react-native run-ios
```

---

# Common Errors

## Invalid Hook Call

Cause:

- duplicate React instance
- missing singleton sharing

Fix:

```js
shared: {
  react: {
    singleton: true,
    eager: true,
  },
}
```

---

## Remote Not Loading

Check:

- remote server running
- correct port
- publicPath
- bundle filename

Verify:

```txt
http://localhost:9001/ios/payments.container.bundle
```

opens successfully.

---

## Runtime Helper Errors

Cause:

Missing MF aliases.

Fix:

```js
'@module-federation/runtime/helpers'
```

and:

```js
'@module-federation/error-codes/browser'
```

---

# Future Architecture

Planned remotes:

- Payments
- Insurance
- Marketplace
- Chat

Each remote will own:

- feature UI
- feature routes
- business logic
- internal navigation

Host owns:

- global navigation
- auth
- orchestration
- platform services

---

# Tech Stack

- React Native
- Re.Pack
- Rspack
- Module Federation V2
- pnpm

---