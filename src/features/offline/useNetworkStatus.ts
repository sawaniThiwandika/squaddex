import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

function isStateOffline(state: NetInfoState): boolean {
  return state.isConnected === false || state.isInternetReachable === false;
}

export function useNetworkStatus(): { isOffline: boolean } {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let active = true;

    NetInfo.fetch().then((state) => {
      if (active) {
        setIsOffline(isStateOffline(state));
      }
    });

    const unsubscribe = NetInfo.addEventListener((state) => {
      if (active) {
        setIsOffline(isStateOffline(state));
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return { isOffline };
}
