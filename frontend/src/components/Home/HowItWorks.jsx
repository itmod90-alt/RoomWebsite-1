const steps = [
  { icon: "📝", title: "Account banao", text: "Owner ya Tenant ban kar register karo." },
  { icon: "🔍", title: "Room dhundo / post karo", text: "Tenant filters se room dhundta hai, Owner room post karta hai." },
  { icon: "📩", title: "Inquiry bhejo", text: "Tenant inquiry bhejta hai, Owner accept ya reject karta hai." },
];

const HowItWorks = () => (
  <section className="section">
    <h2>Kaise kaam karta hai</h2>
    <div className="steps">
      {steps.map((s) => (
        <div key={s.title} className="step">
          <div className="icon">{s.icon}</div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;