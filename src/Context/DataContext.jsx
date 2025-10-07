import React, { createContext, useEffect, useState } from 'react'

export const DataContextPr = createContext()
function DataContext({children}) {
    const [cntdata, setCntData] = useState([])
    
    useEffect(() => {
        fetch('https://raw.githubusercontent.com/TheOksigen/purfect_data/refs/heads/main/country.json')
        .then(res => res.json())
        .then(item => setCntData(item))
    }, [])
    
    return (    
        <DataContextPr.Provider value={cntdata} >
            {children}
        </DataContextPr.Provider>
    )
}

export default DataContext