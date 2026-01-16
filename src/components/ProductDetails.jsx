import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Container, Row, Col, Card } from "react-bootstrap"


const fetchProductDetails=(prodId)=>{
    const products= axios.get(`https://fakestoreapi.com/products/${prodId}`)
    return products;
}

const ProductDetails = () => {
    const {id}= useParams();

  const {data, isLoading, isError, error, refetch}= useQuery({
        queryKey: ["products",id],
        queryFn: ()=>fetchProductDetails(id),
    })

    if(isLoading){
        return <div className="loading">Loading Products.....</div>
    }

    if(error){
        return <div className="loading">An error has occurred!!{error.message}</div>
    }

    const {title, description, image, price, category, rating }= data?.data||{};

  return (
    <Container>
        <Row>
            <Col className="mb-4 mt-5">
                <Card className="border-0 h-100 shadow-lg">
                <Card.Body>
                    <div className="text-center">
                    <img
                        src={image}
                        height={150}
                        width={150}
                        alt={title}
                    />
                    </div>

                    <div className="fw-bold mt-3 text-center">
                    {title}
                    </div>

                    <div className="text-center m-2">{description}</div>

                    <div className="text-center" >
                    Price: <span >${price}</span>{" "}<br/>
                    Category: <span >{category}</span>
                    </div>

                    <div className="rating text-center fw-bold">
                    ⭐{rating.rate}
                    </div>

                    
                </Card.Body>
                </Card>
            </Col>
        </Row>
    </Container>

  )
}


export default ProductDetails