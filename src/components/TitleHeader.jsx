const TitleHeader = ({ title, sub, id }) => {
  return (
    <header className="section-heading">
      <p className="section-subtitle">{sub}</p>
      <h2 id={id}>{title}</h2>
    </header>
  );
};

export default TitleHeader;
