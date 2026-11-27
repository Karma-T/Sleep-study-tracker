import StatisticLine from "./StatisticLine";

function Statistics({ studying, sleeping, procrastinating }) {
    const total = studying + sleeping + procrastinating;

    if (total === 0) {
        return (
            <section className="statistics-panel" id="stats">
                <h2>Your Breakdown</h2>
                <p className="panel-description">
                    Here's how you've spent your time so far.
                </p>
                <p className="empty-message">
                    No activities recorded yet. Add your first session!
                </p>
            </section>
        );
    }

    const studyPercent = (studying / total) * 100;
    const sleepPercent = (sleeping / total) * 100;
    const procrastinatePercent = (procrastinating / total) * 100;

    const chartStyle = {
        background: `conic-gradient(
         #638eb5 0% ${studyPercent}%,
         #a58dc9 ${studyPercent}% ${studyPercent + sleepPercent}%,
         #e8a080 ${studyPercent + sleepPercent}% 100%
         )`
    };

    return (
        <section className="statistics-panel" id="stats">
          <div className="stats-heading">
            <div>
              <h2>Your Breakdown</h2>
              <p className="panel-description">
                Here's how you've spent your time so far.
              </p>
            </div>
            <span className="session-badge">
              {total} sessions logged
            </span>
          </div>
    
          <div className="stats-content">
            <div className="stats-bars">
              <StatisticLine
                label="Studying"
                count={studying}
                percentage={studyPercent}
                color="#638eb5"
              />
              <StatisticLine
                label="Sleeping"
                count={sleeping}
                percentage={sleepPercent}
                color="#a58dc9"
              />
              <StatisticLine
                label="Procrastinating"
                count={procrastinating}
                percentage={procrastinatePercent}
                color="#e8a080"
              />
            </div>
    
            <div className="chart-section">
              <div className="donut-chart" style={chartStyle}>
                <div className="donut-center">
                  <strong>{total}</strong>
                  <span>Sessions</span>
                </div>
              </div>
    
              <div className="chart-legend">
                <p><span className="legend-dot study-dot"></span> Studying</p>
                <p><span className="legend-dot sleep-dot"></span> Sleeping</p>
                <p><span className="legend-dot scroll-dot"></span> Procrastinating</p>
              </div>
            </div>
          </div>
        </section>
      );
    }
    
    export default Statistics;