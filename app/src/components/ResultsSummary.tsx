import { useMemo } from 'react';
import type { Experiment, UserChoice } from '../types';
import styles from './ResultsSummary.module.css';

interface Props {
  experiments: Experiment[];
  choices: UserChoice[];
  onRestart: () => void;
  onHome: () => void;
}

function getRank(avg: number): { label: string; desc: string; icon: string } {
  if (avg >= 8) return { label: '哲学的暗殺者', desc: 'あなたの思考には一切の甘さがない。論理の果てに至った者だけが選べる答えを選んでいる。', icon: '☠' };
  if (avg >= 6) return { label: '冷静なニヒリスト', desc: '感情より論理、倫理より整合性を優先した。その鋭さは、多くの人が目を背ける真実を見つめている。', icon: '🜏' };
  if (avg >= 4) return { label: '中庸の探求者', desc: 'バランスある思考を持ちながらも、時に厳しい選択を辞さない。最もリアルな哲学者の姿だ。', icon: '⚖' };
  if (avg >= 2) return { label: '慈悲の哲学者', desc: '他者への配慮と感情的知性が高い。しかしその優しさが、時に論理的な帰結から目を背けさせていないか？', icon: '✦' };
  return { label: '聖者の系譜', desc: 'すべての選択で最大限の思いやりを見せた。しかし哲学は時に、善意より論理を要求する。', icon: '☽' };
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

export default function ResultsSummary({ experiments, choices, onRestart, onHome }: Props) {
  const { totalScore, avgScore, answeredCount } = useMemo(() => {
    const total = choices.reduce((sum, c) => sum + c.crueltyScore, 0);
    const avg = choices.length > 0 ? total / choices.length : 0;
    return { totalScore: total, avgScore: avg, answeredCount: choices.length };
  }, [choices]);

  const rank = getRank(avgScore);

  // Category breakdown
  const categoryScores = useMemo(() => {
    const map: Record<string, { total: number; count: number }> = {};
    for (const choice of choices) {
      const exp = experiments.find((e) => e.id === choice.experimentId);
      if (!exp) continue;
      if (!map[exp.category]) map[exp.category] = { total: 0, count: 0 };
      map[exp.category].total += choice.crueltyScore;
      map[exp.category].count += 1;
    }
    return Object.entries(map).map(([cat, { total, count }]) => ({
      category: cat,
      avg: total / count,
    })).sort((a, b) => b.avg - a.avg);
  }, [choices, experiments]);

  const handleCopy = () => {
    const text = `思考実験アドベンチャー完走！
称号：${rank.label}
残酷度スコア：${avgScore.toFixed(1)} / 10（全${answeredCount}問）
https://marutaniiine.github.io/thought-experiment-adventure/`;
    navigator.clipboard.writeText(text).catch(() => undefined);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.homeBtn} onClick={onHome}>← ホーム</button>
        <div className={styles.ornament} aria-hidden="true">✦ 探求完了 ✦</div>
        <h1 className={styles.title}>哲学的診断結果</h1>
        <p className={styles.subtitle}>{answeredCount}問 / {experiments.length}問 回答</p>
      </div>

      {/* Rank card */}
      <div className={styles.rankCard}>
        <div className={styles.rankIcon} aria-hidden="true">{rank.icon}</div>
        <div className={styles.rankLabel}>あなたの称号</div>
        <div className={styles.rankName}>{rank.label}</div>
        <p className={styles.rankDesc}>{rank.desc}</p>

        <div className={styles.scoreRow}>
          <div className={styles.scoreItem}>
            <span className={styles.scoreNum}>{avgScore.toFixed(1)}</span>
            <span className={styles.scoreLabel}>残酷度スコア（平均）</span>
          </div>
          <div className={styles.scoreDivider} aria-hidden="true" />
          <div className={styles.scoreItem}>
            <span className={styles.scoreNum}>{totalScore}</span>
            <span className={styles.scoreLabel}>合計スコア</span>
          </div>
          <div className={styles.scoreDivider} aria-hidden="true" />
          <div className={styles.scoreItem}>
            <span className={styles.scoreNum}>{answeredCount}</span>
            <span className={styles.scoreLabel}>回答数</span>
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      {categoryScores.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>分野別 残酷度</h2>
          <div className={styles.categoryList}>
            {categoryScores.map(({ category, avg }) => (
              <div key={category} className={styles.categoryRow}>
                <span
                  className={styles.categoryTag}
                  style={{ background: CATEGORY_COLOR[category] ?? '#888' }}
                >
                  {category}
                </span>
                <div className={styles.categoryBarWrap}>
                  <div
                    className={styles.categoryBar}
                    style={{
                      width: `${(avg / 10) * 100}%`,
                      background: CATEGORY_COLOR[category] ?? '#888',
                    }}
                  />
                </div>
                <span className={styles.categoryScore}>{avg.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Answers log */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>全回答記録</h2>
        <div className={styles.answerList}>
          {experiments.map((exp, i) => {
            const userChoice = choices.find((c) => c.experimentId === exp.id);
            const choice = userChoice
              ? exp.choices.find((c) => c.id === userChoice.choiceId)
              : null;
            const catColor = CATEGORY_COLOR[exp.category] ?? '#888';

            return (
              <div key={exp.id} className={`${styles.answerRow} ${!choice ? styles.skipped : ''}`}>
                <span className={styles.answerNum} style={{ color: catColor }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={styles.answerBody}>
                  <div className={styles.answerTitle}>{exp.title}</div>
                  {choice ? (
                    <div className={styles.answerChoice}>{choice.text}</div>
                  ) : (
                    <div className={styles.answerSkip}>未回答</div>
                  )}
                </div>
                {choice && (
                  <div className={styles.answerScore}>
                    <div className={styles.miniDots}>
                      {Array.from({ length: 10 }).map((_, j) => (
                        <div
                          key={j}
                          className={`${styles.miniDot} ${j < choice.crueltyScore ? styles.miniActive : ''}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button className={styles.copyBtn} onClick={handleCopy}>
          結果をコピー
        </button>
        <button className={styles.restartBtn} onClick={onRestart}>
          もう一度挑戦
        </button>
      </div>
    </div>
  );
}
