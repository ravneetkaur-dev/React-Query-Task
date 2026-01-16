import { useInfiniteQuery } from "@tanstack/react-query" 
import axios from "axios"
import { Link } from "react-router-dom"
import { Card, Container, Row, Col, Button } from "react-bootstrap"
import "./Products.css"
import { useEffect, useState } from "react"
import {useInView} from "react-intersection-observer"

const fetchProducts=(pageParam)=>{
    const products= axios.get(`https://fakestoreapi.com/products?limit=5&page=${pageParam}`);
    return products;
}

const InfiniteScrollProducts = () => {
    // const [page, setPage]= useState(1);
    const {data, isLoading, isError, error,fetchNextPage}= useInfiniteQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
        initialPageParam: 1,
        getNextPageParam: (_lastPage, allPages)=>{
            if(allPages.length<4){
                return allPages.length+1;
            }else{
                return undefined;
            }
        }
    })

    const {ref, inView}= useInView();

    useEffect(()=>{
        if(inView){
            fetchNextPage();
        }
    },[fetchNextPage, inView])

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
            {data?.pages?.map(page => {
                return page?.data.map(product=>{
            return <Col key={product.id} lg={4} md={6} sm={12} className="mb-4">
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
            })})
        }
        </Row>
        <div ref={ref}></div>
    </Container>
    

  )
}

export default InfiniteScrollProducts