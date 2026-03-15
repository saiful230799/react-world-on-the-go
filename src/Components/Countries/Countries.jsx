import React, { use } from 'react';
import Country from '../Country/country';

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countriesData);
    return (
        <div>
            <h2>COuntry</h2>
            <h1>In the Countries: {countries.length}</h1>
            {
                countries.map(country => <Country key={country.cca3.cca3} country={country}></Country>)
            }
        </div>
    );
};

export default Countries;