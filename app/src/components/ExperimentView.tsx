import { useState, useEffect } from 'react';
import type { Experiment, Choice, UserChoice } from '../types';
import styles from './ExperimentView.module.css';

interface Props {
  experiment: Experiment;
  experimentIndex: number;
  totalCount: number;
  previousChoice?: UserChoice;
  onChoose: (choice: UserChoice) => void;
  onNext: () => void;
  onPrev: () => void;
  onHome: () => void;
}

const CATEGORY_COLOR: Record<string, string> = {
  '倫理学': '#c0392b',
  '形而上学': '#8e44ad',
  '認識論': '#2980b9',
  '心の哲学': '#16a085',
  '政治哲学': '#d35400',
  '決定理論': '#27ae60',
  '論理学': '#2c3e50',
  '哲学一般': '#7f8c8d',
};

export default function ExperimentView({
  experiment,
  experimentIndex,
  totalCount,
  previousChoice,
  onChoose,
  onNext,
  onPrev,
  onHome,
}: Props) {
  const [selected, setSelected] = useState<Choice | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setAnimIn(false);
    setRevealed(false);

    if (previousChoice) {
      const prev = experiment.choices.find((c) => c.id === previousChoice.choiceId);
      if (prev) {
        setSelected(prev);
        setRevealed(true);
      } else {
        setSelected(null);
      }
    } else {
      setSelected(null);
    }

    const t = setTimeout(() => setAnimIn(true), 50);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiment.id, previousChoice]);

  const handleChoose = (choice: Choice) => {
    if (revealed) return;
    setSelected(choice);
    setTimeout(() => {
      setRevealed(true);
      onChoose({
        experimentId: experiment.id,
        choiceId: choice.id,
        crueltyScore: choice.crueltyScore,
      });
    }, 300);
  };

  const progress = ((experimentIndex + 1) / totalCount) * 100;
  const catColor = CATEGORY_COLOR[experiment.category] ?? '#d4a017';
  const isLast = experimentIndex === totalCount - 1;

  return (
    <div className={`${styles.container} ${animIn ? styles.visible : ''}`}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <button className={styles.homeBtn} onClick={onHome} aria-label="ホームへ">
          ← ホーム
        </button>
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
          <span className={styles.progressText}>
            {experimentIndex + 1} / {totalCount}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className={styles.content}>
        {/* Meta */}
        <div className={styles.meta}>
          <span
            className={styles.category}
            style={{ background: catColor, boxShadow: `0 0 12px ${catColor}60` }}
          >
            {experiment.category}
          </span>
          <span className={styles.num}>#{experimentIndex + 1}</span>
        </div>

        <h1 className={styles.title}>{experiment.title}</h1>
        <p className={styles.subtitle}>{experiment.subtitle}</p>

        {/* Description */}
        <div className={styles.descCard}>
          <div className={styles.descQuote} aria-hidden="true">"</div>
          <p className={styles.desc}>{experiment.description}</p>
        </div>

        {/* Choices */}
        <div className={styles.choices}>
          <div className={styles.choicesHeader}>
            <p className={styles.choicesLabel}>あなたの答えは？</p>
            {!revealed && (
              <p className={styles.choicesHint}>選ぶと哲学者のコメントが現れる</p>
            )}
          </div>
          <div className={styles.choiceList}>
            {experiment.choices.map((choice) => {
              const isChosen = selected?.id === choice.id;
              const isOther = selected && !isChosen;

              return (
                <button
                  key={choice.id}
                  className={`
                    ${styles.choiceBtn}
                    ${isChosen ? styles.chosen : ''}
                    ${isOther ? styles.dimmed : ''}
                    ${revealed ? styles.locked : ''}
                  `}
                  onClick={() => handleChoose(choice)}
                  disabled={revealed && !isChosen}
                  aria-pressed={isChosen}
                >
                  <span className={styles.choiceText}>{choice.text}</span>
                  {revealed && (
                    <div className={styles.worldStat}>
                      <span className={styles.statLabel}>世界の選択</span>
                      <div className={styles.statBar}>
                        <div
                          className={styles.statFill}
                          style={{
                            width: `${choice.worldPercent}%`,
                            background: isChosen ? catColor : 'rgba(255,255,255,0.15)',
                          }}
                        />
                      </div>
                      <span className={styles.statNum}>{choice.worldPercent}%</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Philosopher reveal */}
        {revealed && selected && (
          <div className={`${styles.reveal} ${styles.revealAnim}`}>
            <div className={styles.revealHeader}>
              <div className={styles.philosopherIcon} aria-hidden="true">⚖</div>
              <div>
                <p className={styles.philosopherLabel}>哲学者のコメント</p>
                <p className={styles.philosopher}>{selected.philosopher}</p>
              </div>
            </div>
            <p className={styles.comment}>{selected.philosopherComment}</p>

            <div className={styles.crueltyWrap}>
              <span className={styles.crueltyLabel}>
                選択の「残酷度」
                <span className={styles.crueltyNote}>（誰かを犠牲にする度合い）</span>
              </span>
              <div className={styles.crueltyBar}>
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${styles.crueltyDot} ${i < selected.crueltyScore ? styles.crueltyActive : ''}`}
                  />
                ))}
              </div>
              <span className={styles.crueltyScore}>{selected.crueltyScore}/10</span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className={styles.nav}>
          <button
            className={styles.navBtn}
            onClick={onPrev}
            disabled={experimentIndex === 0}
          >
            ← 前へ
          </button>

          {revealed && (
            <button
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={onNext}
            >
              {isLast ? '結果を見る' : '次の実験へ →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
