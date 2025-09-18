import { useState } from 'react'
import React from 'react'
import AccountTog from '../AccountTog/AccountTog'
import Search from '../Search/Search'
import { CommandMenu } from '../CommandMenu/CommandMenu'
import { RouteSelect } from '../RouteSelect/RouteSelect'
import {Plan} from './Plan'
const Sidebar = () => {
  return (
    <div>
       <div className="main overflow-y-clip sticky top-4 h-[calc(100vh-32px-48px)]">
            <AccountTog />
            <Search />
            <RouteSelect />
       </div>
       
         <Plan />

    </div>
  )
}

export default Sidebar
