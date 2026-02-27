import { useMemo } from 'react';
import type { Experiment } from '../types';
import styles from './StartScreen.module.css';

interface Props {
  experiments: Experiment[];
  onStart: () => void;
  onJump: (index: number) => void;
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

// Deterministic star positions using seeded values (no re-render flicker)
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export default function StartScreen({ experiments, onStart, onJump }: Props) {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: seededRandom(i * 3) * 100,
        top: seededRandom(i * 3 + 1) * 100,
        delay: seededRandom(i * 3 + 2) * 3,
        size: seededRandom(i * 3 + 3) * 2 + 1,
      })),
    []
  );

  return (
    <div className={styles.container}>
      <div className={styles.stars} aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className={styles.star}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              animationDelay: `${s.delay}s`,
              width: `${s.size}px`,
              height: `${s.size}px`,
            }}
          />
        ))}
      </div>

      <header className={styles.header}>
        <div className={styles.ornament} aria-hidden="true">✦ ✦ ✦</div>
        <h1 className={styles.title}>思考実験<br />アドベンチャー</h1>
        <p className={styles.subtitle}>
          20の哲学的思考実験があなたを待っている
        </p>
        <p className={styles.description}>
          トロッコ問題から功利モンスターまで——<br />
          あなたの答えが、あなたの哲学を明かす。<br />
          <span className={styles.descSmall}>選択肢を選ぶと哲学者のコメントが現れる</span>
        </p>
        <button className={styles.startBtn} onClick={onStart}>
          探求を始める
          <span className={styles.arrow}>→</span>
        </button>
        <p className={styles.hint}>全20問 · 好きな実験からスタート可 · 途中で止めてもOK</p>
      </header>

      <section className={styles.listSection}>
        <h2 className={styles.listTitle}>収録された思考実験（クリックで直接移動）</h2>
        <div className={styles.grid}>
          {experiments.map((exp, i) => (
            <button
              key={exp.id}
              className={styles.card}
              onClick={() => onJump(i)}
              title={`${exp.title}へジャンプ`}
            >
              <span
                className={styles.cardNum}
                style={{ color: CATEGORY_COLOR[exp.category] ?? '#d4a017' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.cardTitle}>{exp.title}</span>
              <span
                className={styles.cardCategory}
                style={{ background: CATEGORY_COLOR[exp.category] ?? '#d4a017' }}
              >
                {exp.category}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
