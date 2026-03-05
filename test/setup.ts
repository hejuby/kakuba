// node.js 환경에서는 indexedDB가 존재하지 않으므로,
// 테스트를 돌릴 때 브라우저처럼 동작하도록 가짜 indexedDB를 주입합니다.
import 'fake-indexeddb/auto';
