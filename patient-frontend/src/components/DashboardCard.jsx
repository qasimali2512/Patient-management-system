function DashboardCard({ title, value, color }) {
  return (
    <div className="card shadow-sm h-100 border-0">
      <div className="card-body text-center">

        <div
          className={`rounded-circle ${color} text-white d-inline-flex justify-content-center align-items-center mb-3`}
          style={{
            width: "60px",
            height: "60px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          {value}
        </div>

        <h6 className="text-muted">
          {title}
        </h6>

      </div>
    </div>
  );
}

export default DashboardCard;