import React from 'react'

function Results({params}:{params: {name: string; location: string};}) {
    const {name, location} = params;

    return (
        <div>Results</div>
    )
}

export default Results