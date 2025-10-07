import React, { useContext, useState } from 'react'
import Card from './Card'
import Title from './Title'
import { useParams } from 'react-router-dom'
import { DataContextPr } from '../Context/DataContext'

function Main() {

  let cntdata = useContext(DataContextPr)
    const [search, setSearch] = useState('')
    const {region} = useParams()
    console.log(region)
    
    return (
        <>
            {!region && <Title cntdata={cntdata} setSearch={setSearch} search={search} />}
            <div className='py-7 dark:bg-gray-800 dark:text-gray-300 bg-gray-100 flex justify-center items-center flex-wrap gap-3'>
                {
                    cntdata
                        .filter(item => (item.region == region || !region) && item.name.toLowerCase().startsWith(search.toLowerCase()))
                        .map((item, i) => <Card key={i} {...item} />)
                }
            </div>
        </>
    )
}

export default Main