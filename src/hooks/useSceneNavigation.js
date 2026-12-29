import { useCallback, useState } from 'react';

export function useSceneNavigation(initialScene = 'landing') {
  const [activeScene, setActiveScene] = useState(initialScene);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = useCallback((sceneId) => {
    setActiveScene((current) => {
      if (current === sceneId) return current;
      setIsTransitioning(true);
      window.setTimeout(() => setIsTransitioning(false), 600);
      return sceneId;
    });
  }, []);

  return {
    activeScene,
    isTransitioning,
    navigateTo,
  };
}
