// src/hooks/useEip6963Providers.ts
import { useState, useEffect } from 'react';
import type { EIP6963ProviderDetail, EIP6963AnnounceProviderEvent } from '../types/eip6963.d'; 

export const useEip6963Providers = () => {
  const [providers, setProviders] = useState<EIP6963ProviderDetail[]>([]);

  useEffect(() => {
    // 👇 콜백 함수의 event 인자에 타입을 명시합니다. (import type으로 가져온 타입 사용)
    const handleAnnounce = (event: EIP6963AnnounceProviderEvent) => {
      // 새로운 Provider가 이미 목록에 있는지 확인
      if (!providers.some(p => p.info.uuid === event.detail.info.uuid)) {
        setProviders(prev => [...prev, event.detail]);
      }
    };

    // 지갑들이 자신을 알릴 때 이벤트를 수신합니다.
    window.addEventListener('eip6963:announceProvider', handleAnnounce as EventListener);
    // 💡 참고: EventListener로 캐스팅하여 TypeScript가 window.addEventListener의 표준 서명과 일치하는지 확인하게 할 수도 있습니다.
    // 하지만 대부분의 경우 CustomEvent 타입을 사용하여 명확하게 작성하는 것이 좋습니다.

    // 컴포넌트 마운트 시, 지갑들에게 자신을 알려달라고 요청합니다.
    window.dispatchEvent(new Event('eip6963:requestProvider'));

    return () => {
      window.removeEventListener('eip6963:announceProvider', handleAnnounce as EventListener);
    };
  }, [providers]);

  return providers;
};