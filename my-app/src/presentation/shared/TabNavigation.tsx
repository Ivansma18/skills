export type TabOption<Tab extends string> = {
  id: Tab
  label: string
}

type TabNavigationProps<Tab extends string> = {
  ariaLabel: string
  tabs: TabOption<Tab>[]
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export function TabNavigation<Tab extends string>({
  ariaLabel,
  tabs,
  activeTab,
  onTabChange,
}: TabNavigationProps<Tab>) {
  return (
    <nav className="tabs" aria-label={ariaLabel}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={activeTab === tab.id ? 'tab active' : 'tab'}
          onClick={() => onTabChange(tab.id)}
          aria-current={activeTab === tab.id ? 'page' : undefined}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
