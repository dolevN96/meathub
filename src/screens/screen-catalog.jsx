// MeatHub - Screen: Product Catalog
const CatalogScreen = ({ onNavigate }) => {
  const [search, setSearch] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('הכל');
  const [activeGrade, setActiveGrade] = React.useState('הכל');
  const [sortBy, setSortBy] = React.useState('price_asc');
  const [showFilters, setShowFilters] = React.useState(false);

  const filtered = React.useMemo(() => {
    let list = [...PRODUCTS];
    if (search) list = list.filter(p => p.name.includes(search) || p.nameEn.toLowerCase().includes(search.toLowerCase()) || getImporter(p.importer)?.name.includes(search));
    if (activeCategory !== 'הכל') list = list.filter(p => p.category === activeCategory);
    if (activeGrade !== 'הכל') list = list.filter(p => p.grade === activeGrade);
    if (sortBy === 'price_asc') list.sort((a, b) => a.priceGroup - b.priceGroup);
    if (sortBy === 'price_desc') list.sort((a, b) => b.priceGroup - a.priceGroup);
    if (sortBy === 'saving') list.sort((a, b) => getSavingPercent(b.priceRetail, b.priceGroup) - getSavingPercent(a.priceRetail, a.priceGroup));
    if (sortBy === 'grade') list.sort((a, b) => b.grade.localeCompare(a.grade));
    return list;
  }, [search, activeCategory, activeGrade, sortBy]);

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 80 }}>
      <TopHeader title="קטלוג נתחים" rightActions={
        <button onClick={() => setShowFilters(v => !v)} style={{ background: showFilters ? '#6B1A2A' : '#FAF6F0', border: `1px solid ${showFilters ? '#6B1A2A' : '#EDE5DC'}`, borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon name="filter" size={17} color={showFilters ? '#fff' : '#2A1518'} />
        </button>
      } />

      <SearchBar value={search} onChange={setSearch} placeholder="חיפוש נתח, יבואן..." />

      {/* Category chips */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingRight: 16, paddingLeft: 16, paddingBottom: 4, scrollbarWidth: 'none' }}>
        {CATEGORIES.map(cat => (
          <Tag key={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)}>{cat}</Tag>
        ))}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div style={{ margin: '10px 16px', background: '#fff', borderRadius: 14, padding: 16, border: '1px solid #EDE5DC', boxShadow: '0 2px 12px rgba(42,21,24,0.08)' }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: '#2A1518', marginBottom: 10 }}>דרגת איכות (Grade)</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {GRADES.map(g => (
              <Tag key={g} active={activeGrade === g} onClick={() => setActiveGrade(g)} style={{ minWidth: 44, textAlign: 'center' }}>{g}</Tag>
            ))}
          </div>
          <div style={{ fontWeight: 700, fontSize: 13, color: '#2A1518', marginBottom: 10 }}>מיון לפי</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { key: 'price_asc', label: 'מחיר: נמוך→גבוה' },
              { key: 'price_desc', label: 'מחיר: גבוה→נמוך' },
              { key: 'saving', label: 'חיסכון גבוה' },
              { key: 'grade', label: 'Grade גבוה' },
            ].map(s => (
              <Tag key={s.key} active={sortBy === s.key} onClick={() => setSortBy(s.key)}>{s.label}</Tag>
            ))}
          </div>
        </div>
      )}

      {/* Results count */}
      <div style={{ padding: '10px 16px 6px', fontSize: 12, color: '#6B5651', fontWeight: 600 }}>
        {filtered.length} נתחים זמינים
      </div>

      {/* Grid */}
      <div style={{ padding: '0 16px' }}>
        <ResponsiveGrid mobileColumns={1} tabletColumns={2} desktopColumns={3} gap={12}>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onPress={() => {
              const groups = getGroupsByProduct(p.id);
              onNavigate('group', { productId: p.id, groupId: groups[0]?.id || GROUPS[0].id });
            }} />
          ))}
        </ResponsiveGrid>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 32px', color: '#6B5651' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>לא נמצאו תוצאות</div>
          <div style={{ fontSize: 13 }}>נסה לשנות את הסינון</div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { CatalogScreen });
