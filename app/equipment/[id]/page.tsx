
import EquipmentDetails from "@/components/equipment-details";
import { getSingleEquipment } from "@/lib/api/equipments";
import { EquipmentDataType } from "@/lib/eqtype";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

const EquipmentPage = async ({ params }: Props) => {

    const { id } = await params;

    const equipment: EquipmentDataType = await getSingleEquipment(id);

    return (
        <div>
            <EquipmentDetails equipment={equipment} />
        </div>
    );
};

export default EquipmentPage;
