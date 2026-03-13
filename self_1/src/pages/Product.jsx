import data from '../product.json'
import { BrowserRouter as Router, Route, NavLink } from 'react-router-dom'


//Product.jsx

function Product() {

    console.log(data.products);

    return (
        <div className='list'>
            <h2>Product</h2>
            <div>

                {
                    data.products.map(function (item) {

                        return <li key={item.id}>
                            <NavLink to={`/view/${item.id}`}>
                                {<img src={item.thumbnail} alt={item.title} />}
                                <h3>
                                    {item.title}
                                </h3>
                                <p>{item.description}</p>
                            </NavLink>
                        </li>
                    })
                }


            </div>
        </div>
    )
}

export default Product