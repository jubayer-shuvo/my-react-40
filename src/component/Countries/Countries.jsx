import React, { use } from 'react';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    console.log(countries)

    return (
        <div>
            <h2>Hello: {Countries.length}</h2>
        </div>
    );
};

export default Countries;