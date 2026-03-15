

const Country = ({country}) => {
    console.log(country);
    return (
        <div>
            <h1>Bangladesh</h1>
            <img src={"https://flagcdn.com/w320/sj.png"} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
        </div>
    );
};

export default Country;