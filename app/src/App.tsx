import { useState, useCallback } from 'react';
import type { UserChoice } from './types';
import { experiments } from './data/experiments';
import StartScreen from './components/StartScreen';
import ExperimentView from './components/ExperimentView';
import ResultsSummary from './components/ResultsSummary';

type Screen = 'start' | 'experiment' | 'results';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [choices, setChoices] = useState<UserChoice[]>([]);

  const handleStart = useCallback(() => {
    setCurrentIndex(0);
    setScreen('experiment');
  }, []);

  const handleJump = useCallback((index: number) => {
    setCurrentIndex(index);
    setScreen('experiment');
  }, []);

  const handleChoose = useCallback((choice: UserChoice) => {
    setChoices((prev) => {
      const without = prev.filter((c) => c.experimentId !== choice.experimentId);
      return [...without, choice];
    });
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex >= experiments.length - 1) {
      setScreen('results');
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  const handleHome = useCallback(() => {
    setScreen('start');
  }, []);

  const handleRestart = useCallback(() => {
    setChoices([]);
    setCurrentIndex(0);
    setScreen('start');
  }, []);

  if (screen === 'start') {
    return (
      <StartScreen
        experiments={experiments}
        onStart={handleStart}
        onJump={handleJump}
      />
    );
  }

  if (screen === 'experiment') {
    const experiment = experiments[currentIndex];
    const previousChoice = choices.find((c) => c.experimentId === experiment.id);
    return (
      <ExperimentView
        experiment={experiment}
        experimentIndex={currentIndex}
        totalCount={experiments.length}
        previousChoice={previousChoice}
        onChoose={handleChoose}
        onNext={handleNext}
        onPrev={handlePrev}
        onHome={handleHome}
      />
    );
  }

  return (
    <ResultsSummary
      experiments={experiments}
      choices={choices}
      onRestart={handleRestart}
      onHome={handleHome}
    />
  );
}
