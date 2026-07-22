import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Dashboard from '@/components/layout/Dashboard'
import ViralTracker from '@/components/viral/ViralTracker'
import RemixJudge from '@/components/remix/RemixJudge'
import EnglishLearning from '@/components/english/EnglishLearning'
import EcommerceIdeas from '@/components/ecommerce/EcommerceIdeas'
import DailyActions from '@/components/actions/DailyActions'
import AISettingsPanel from '@/components/settings/AISettingsPanel'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/viral" element={<ViralTracker />} />
          <Route path="/remix" element={<RemixJudge />} />
          <Route path="/english" element={<EnglishLearning />} />
          <Route path="/ecommerce" element={<EcommerceIdeas />} />
          <Route path="/actions" element={<DailyActions />} />
          <Route path="/settings" element={<AISettingsPanel />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
