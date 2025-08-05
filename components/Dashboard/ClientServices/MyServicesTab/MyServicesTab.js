import {MyServiceTabWrapper} from "@/components/Dashboard/ClientServices/MyServicesTab/MyServicesTab.styled";
import MyServiceBox from "@/components/Dashboard/ClientServices/MyServiceBox/MyServiceBox";

const MyServicesTab = () => {
    const services = [
        {
            'id': 1,
            'title': 'Performance Training Program',
            'description': 'A comprehensive program designed to improve your strength, endurance, and agility through customized training methods, helping you achieve your performance goals effectively.',
            'user': 'Leslie Alexander',
            'languages': ['English', 'Italian'],
            'price': '$500'
        },
        {
            'id': 2,
            'title': 'Sports Injury Consultation',
            'description': 'A dedicated session to evaluate sports-related injuries, provide targeted treatment plans, and offer expert advice to help you recover and return to peak performance safely.',
            'user': 'Eleanor Pena',
            'languages': ['English'],
            'price': '$500'
        },
        {
            'id': 3,
            'title': 'Nutrition Coaching Session',
            'description': 'A personalized coaching session focused on creating a balanced nutrition plan tailored to your specific needs, helping you optimize your health, energy levels, and athletic performance.',
            'user': 'Jacob Jones',
            'languages': ['English', 'French', 'Spanish'],
            'price': '$500'
        },
    ]
    return (
        <MyServiceTabWrapper>
            {
                services.map((service) => (
                    <MyServiceBox key={service.id} service={service} />
                ))
            }
        </MyServiceTabWrapper>
    );
};

export default MyServicesTab;