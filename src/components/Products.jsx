import { useQuery } from "@tanstack/react-query" 
import axios from "axios"
import { Link } from "react-router-dom"
import { Card, Container, Row, Col, Button } from "react-bootstrap"
import "./Products.css"
import { useState } from "react"

const fetchProducts=(pageId)=>{
    // const products= axios.get(`https://fakestoreapi.com/products?limit=5&page=${pageId}`);
    const products= axios.get(`https://fakestoreapi.com/products/`);
    return products;
}

const Products = () => {
    const [page, setPage]= useState(1);
    const {data, isLoading, isError, error, refetch}= useQuery({
        queryKey: ["products", page],
        queryFn: ()=>fetchProducts(page),
        // enabled: false,
        staleTime: 60000,
        refetchInterval: 60000
    })

    if(isLoading){
        return <div className="loading">Loading Products.....</div>
    }

    if(error){
        return <div className="loading">An error has occurred!! {error.message}</div>
    }

  return (
    <Container>
        <Row>
            {/* <Button onClick={refetch}>Fetch Products</Button> */}
            {data?.data.map(product => (
            <Col key={product.id} lg={4} md={6} sm={12} className="mb-4">
                <Link to={`/products/${product.id}` } className="linkStyle">
                <Card className="border-0 h-100 shadow-lg">
                <Card.Body>
                    <div className="text-center">
                    <img
                        src={product.image}
                        height={150}
                        width={150}
                        alt={product.title}
                    />
                    </div>

                    <div className="fw-bold mt-3 text-center">
                    {product.title}
                    </div>

                    <div className="text-center" >
                    Price: <span >${product.price}</span>{" "}<br/>
                    Category: <span >{product.category}</span>
                    </div>

                    <div className="rating text-center fw-bold">
                    ⭐{product.rating.rate}
                    </div>

                    
                </Card.Body>
                </Card>
                </Link>
            </Col>
            ))}
        </Row>

        {/* <Button onClick={()=>setPage(prev=>prev-1)} disabled={page==1?true:false}>Prev Page</Button>
        <Button onClick={()=>setPage(prev=>prev+1)} disabled={page==3?true:false}>Next Page</Button> */}
    </Container>

  )
}

export default Products