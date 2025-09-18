import React from 'react'
import {Statcards} from './Statcards'
import { ActivityGraph } from './ActivityGraph'
import { UsageRadar } from './UsageRadar'
import { RecentTransactions } from './RecentTransaction'
const Grid = () => {
  return (
    <div className="px-4 grid gap-3 grid-cols-12">
      <Statcards />
      <ActivityGraph />
      <UsageRadar />
      <RecentTransactions />
    </div>
  )
}

export default Grid
