import { Property } from "../../../domain/entities/property";
import { PropertyEntity } from "../entities/property_entity";
import { PropertyMapper } from "./property_mapper";

describe("PropertyMapper", () => {
    it("deve converter PropertyEntity em Property corretamente", () => {
        const propertyEntity = new PropertyEntity();
        propertyEntity.id = "1";
        propertyEntity.name = "Casa de Praia";
        propertyEntity.description = "Uma bela casa na praia";
        propertyEntity.maxGuests = 4;
        propertyEntity.basePricePerNight = 200;

        const property = PropertyMapper.toDomain(propertyEntity);

        expect(property).toBeInstanceOf(Property);
        expect(property.getId()).toBe("1");
        expect(property.getName()).toBe("Casa de Praia");
        expect(property.getDescription()).toBe("Uma bela casa na praia");
        expect(property.getMaxGuests()).toBe(4);
        expect(property.getBasePricePerNight()).toBe(200);
    });

    it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity", () => {
        const propertyEntity = new PropertyEntity();
        propertyEntity.id = "1";
        propertyEntity.name = "";
        propertyEntity.description = "Uma bela casa na praia";
        propertyEntity.maxGuests = 4;
        propertyEntity.basePricePerNight = 200;

        expect(() => {
            PropertyMapper.toDomain(propertyEntity);
        }).toThrow("O nome é obrigatório");
    });

    it("deve converter Property para PropertyEntity corretamente", () => {
        const property = new Property(
            "1",
            "Casa de Praia",
            "Uma bela casa na praia",
            4,
            200
        );

        const propertyEntity = PropertyMapper.toPersistence(property);

        expect(propertyEntity).toBeInstanceOf(PropertyEntity);
        expect(propertyEntity.id).toBe("1");
        expect(propertyEntity.name).toBe("Casa de Praia");
        expect(propertyEntity.description).toBe("Uma bela casa na praia");
        expect(propertyEntity.maxGuests).toBe(4);
        expect(propertyEntity.basePricePerNight).toBe(200);
    });
});
