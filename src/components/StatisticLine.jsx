function StatisticLine({ label, count, percentage, color }) {
    return (
        <div className="stat-row">
            <div className="stat-row-top">
                <span className="stat-name">{label}</span>
                <span className="stat-number">
                    {percentage.toFixed(1)}% ({count})
                </span>
            </div>

            <div className="progress-track">
                <div className="progress-fill" style={{ width: percentage + "%", backgroundColor: color }}>
                </div>
            </div>
        </div>
    );
}

export default StatisticLine;