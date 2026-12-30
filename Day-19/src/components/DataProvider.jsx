function DataProvider({ items, render }) {
  return <div className="card">{render(items)}</div>;
}

export default DataProvider;
