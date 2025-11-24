function SortDropdown({ value, onChange }) {
  return (
    <select className="sort" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="name">Sort by Name</option>
      <option value="email">Sort by Email</option>
    </select>
  );
}

export default SortDropdown;
