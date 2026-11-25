function StatsCards({ stats }) {
  const cards = [
    { label: "Total Leads", value: stats.total, color: "#4F46E5", bg: "#EEF2FF" },
    { label: "New Leads", value: stats.newLeads, color: "#0284C7", bg: "#F0F9FF" },
    { label: "Contacted", value: stats.contacted, color: "#D97706", bg: "#FFFBEB" },
    { label: "Converted", value: stats.converted, color: "#16A34A", bg: "#F0FDF4" },
  ];

  return (
    <div className="row g-3 mb-4">
      {cards.map((card) => (
        <div className="col-12 col-sm-6 col-lg-3" key={card.label}>
          <div
            className="p-3 h-100 rounded-3 border"
            style={{ backgroundColor: card.bg, borderColor: card.color + "20" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-medium">{card.label}</span>
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: card.color,
                }}
              />
            </div>
            <h3 className="fw-bold mb-0">
              {card.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;   