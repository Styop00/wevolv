import {ServiceSearchInput} from "@/components/UI/Inputs/SearchInput/SearchInput.styled";

const SearchInput = ({...props}) => {
    return (
       <ServiceSearchInput {...props} inputProps={{type: 'text', ...props.inputProps}} />
    );
};

export default SearchInput;