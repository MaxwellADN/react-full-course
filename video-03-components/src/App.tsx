import { UserCard } from './components/UserCard'
import { Panel } from './components/Panel'
import { List } from './components/List'

interface Member {
  id: number
  name: string
  role: string
  isOnline: boolean
}

const team: Member[] = [
  { id: 1, name: 'Alex Rivera', role: 'Lead Frontend Engineer', isOnline: true },
  { id: 2, name: 'Sam Patel', role: 'Product Designer', isOnline: true },
  { id: 3, name: 'Jordan Lee', role: 'Backend Engineer', isOnline: false },
]

export default function App() {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 24 }}>Components, Props & TypeScript</h1>
      <Panel title="Team Directory (Generic List<T>)">
        <List
          items={team}
          renderItem={(member) => (
            <UserCard name={member.name} role={member.role} isOnline={member.isOnline} />
          )}
        />
      </Panel>
    </div>
  )
}
