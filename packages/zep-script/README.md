# ZEP Script

Development support for [ZEP](https://zep.us) Script.

## Installation

### Initialize a new ZEP Script project

```bash
npx zep-script init MyZepApp
```

### Add to existing ZEP Script project

```bash
yarn add zep-script --dev
# or
npm install zep-script --save-dev
```

## Usage

### Using CLI

You can use useful command line interface provided by this package. 

See usage of the CLI in [here](https://github.com/zep-us/zep-script-sdk/tree/main/packages/zep-script-cli).

### TypeScript support

You can use TypeScript type definitions provided by this package.

Add following at the top of your main.ts file:

```js
import 'zep-script';
```

Then you will be able to use ZEP Script's namespaces in global scope.

```ts
import 'zep-script';

ScriptApp.showCenterLabel("Hello world");
```

### API hover language

Editor hovers are rendered from the JSDoc comments in the `.d.ts` file that TypeScript loads for the imported module. TypeScript does not switch third-party package comments by the user's editor locale, so one `import 'zep-script'` entrypoint cannot automatically show Korean comments for Korean users and English comments for English users.

If localized API hovers are required, provide separate declaration entrypoints (for example `zep-script/ko` and `zep-script/en`) or separate packages with language-specific `.d.ts` files. The current package ships one shared declaration set.

### Zero-downtime deployment migration

Use `ScriptApp.onMigrationStart` to persist in-memory state before server migration, then restore it from storage when the app starts again. Players who rejoin through migration can be detected with `player.isMigrationJoin`.

```ts
ScriptApp.onMigrationStart.Add(() => {
  ScriptApp.setStorage(JSON.stringify(currentGameState));
});

ScriptApp.onInit.Add(() => {
  ScriptApp.getStorage((savedState) => {
    if (savedState) {
      restoreGameState(JSON.parse(savedState));
    }
  });
});

ScriptApp.onJoinPlayer.Add((player) => {
  if (player.isMigrationJoin) {
    restorePlayerState(player);
  }
});
```

### Transpiling

As some APIs of ZEP Script conflicts with TypeScript's namespaces, you need to use babel to transpile your code.

Add plugin to your babel config:

```js
module.exports = {
  // ...
  plugins: [
    // ...
    '@zep.us/zep-script',
  ],
};
```

## ZEP Script API Documentation

Refer to official documentation page:

- [English](https://docs.zep.us/zep-script)
- [Korean](https://docs-kr.zep.us/zep-script)

### Object absorption (supporting runtime required)

정지한 자기 앱 오브젝트를 소비하고 플레이어에게 날아가는 복사본을 표시합니다. 아래 API는 지원 서버/클라이언트가 필요하며 타입 패키지 설치만으로 런타임 기능이 활성화되지는 않습니다. 거리 판정과 보상은 앱에서 처리합니다. durationMs는 기본 300ms, 정수 1~10000ms입니다.

```ts
import "zep-script";
import type { ScriptPlayer } from "zep-script";

function collect(player: ScriptPlayer) {
  const consumed = ScriptMap.absorbObjectWithKey("reward-17", player.id, { durationMs: 300 });
  if (consumed) {
    // 서버 소비는 완료됐습니다. 앱의 보상 로직을 실행할 수 있습니다.
  }
  player.absorbIndividualObject("personal-reward-17");
}
```

공유 API의 true는 서버 소비 완료를 뜻하며 시각적 도착 완료를 기다리지 않습니다. 개인 API는 개인 원본만 소비하고 공유 원본으로 폴백하지 않습니다. 원본이 없거나 이미 소비됐으면 false이고, 같은 key로 새 원본을 만들면 다시 소비할 수 있습니다. 잘못된 옵션은 소비 전에 오류를 발생시킵니다. 효과를 모르는 클라이언트에는 원본 삭제만 표시됩니다.
