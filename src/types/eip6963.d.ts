// src/types/eip6963.d.ts 또는 src/vite-env.d.ts
import { Eip1193Provider } from 'ethers'; // Ethers.js의 Eip1193Provider 타입을 사용

// EIP-6963 Provider Info
interface EIP6963ProviderInfo {
  uuid: string;
  name: string;
  icon: string;
  rdns: string;
}

// EIP-6963 Provider Detail
interface EIP6963ProviderDetail {
  info: EIP6963ProviderInfo;
  provider: Eip1193Provider; // Ethers.js의 Provider 타입
}

// EIP-6963 Announce Event
interface EIP6963AnnounceProviderEvent extends CustomEvent {
  type: 'eip6963:announceProvider';
  detail: EIP6963ProviderDetail;
}

// Global Window 객체에 이벤트 추가
declare global {
  interface Window {
    ethereum?: Eip1193Provider; // 기존 window.ethereum과의 호환성을 위해 남겨둠
    addEventListener(
      type: 'eip6963:announceProvider',
      listener: (event: EIP6963AnnounceProviderEvent) => void,
      options?: boolean | AddEventListenerOptions,
    ): void;
    // ... 필요한 EIP-6963 이벤트 타입들을 추가
  }
}

// EIP-6963 Request Event (지갑들에게 자신을 알려달라고 요청)
interface EIP6963RequestProviderEvent extends Event {
  type: 'eip6963:requestProvider';
}