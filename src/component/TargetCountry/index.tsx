import { CountryType } from "@/utils/types"

const TargetCountry = ({name, image}: CountryType) => {
    return(
        <div>
            <img src={image} alt={name} />

        </div>
    )
}

export default TargetCountry