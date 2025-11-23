import Button from "@/components/ui/Button"
const TestingPage = () => {
    return (
        <section className='container'>
            <h1 className='display-xl fw-regular'>
                This is Testing 
            </h1>
            {/* Hero CTA: text + arrow xuất hiện khi hover */}
            <Button variant="cta">
                KHÁM PHÁ NGAY
            </Button>

            {/* Button nền trắng, không arrow */}
            <Button variant="white">
                THÊM VÀO GIỎ
            </Button>

            {/* Button brand (đỏ), không arrow */}
            <Button variant="brand">
                THÊM VÀO GIỎ
            </Button>

            {/* Nếu bạn muốn button trắng cũng có arrow luôn */}
            <Button variant="white" showArrow>
                KHÁM PHÁ NGAY
            </Button>
        </section>


    )
}
export default TestingPage