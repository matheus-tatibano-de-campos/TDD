import { Booking } from "../../../domain/entities/booking";
import { Property } from "../../../domain/entities/property";
import { User } from "../../../domain/entities/user";
import { DateRange } from "../../../domain/value_objects/date_range";
import { BookingEntity } from "../entities/booking_entity";
import { PropertyEntity } from "../entities/property_entity";
import { UserEntity } from "../entities/user_entity";
import { BookingMapper } from "./booking_mapper";

describe("BookingMapper", () => {
    it("deve converter BookingEntity em Booking corretamente", () => {
        const userEntity = new UserEntity();
        userEntity.id = "1";
        userEntity.name = "João Silva";

        const propertyEntity = new PropertyEntity();
        propertyEntity.id = "1";
        propertyEntity.name = "Casa de Praia";
        propertyEntity.description = "Uma bela casa na praia";
        propertyEntity.maxGuests = 4;
        propertyEntity.basePricePerNight = 200;

        const bookingEntity = new BookingEntity();
        bookingEntity.id = "1";
        bookingEntity.guest = userEntity;
        bookingEntity.property = propertyEntity;
        bookingEntity.startDate = new Date("2024-12-20");
        bookingEntity.endDate = new Date("2024-12-25");
        bookingEntity.guestCount = 2;
        bookingEntity.totalPrice = 1000;
        bookingEntity.status = "CONFIRMED";

        const booking = BookingMapper.toDomain(bookingEntity);

        expect(booking).toBeInstanceOf(Booking);
        expect(booking.getId()).toBe("1");
        expect(booking.getGuest().getId()).toBe("1");
        expect(booking.getGuest().getName()).toBe("João Silva");
        expect(booking.getProperty().getId()).toBe("1");
        expect(booking.getProperty().getName()).toBe("Casa de Praia");
        expect(booking.getDateRange().getStartDate()).toEqual(new Date("2024-12-20"));
        expect(booking.getDateRange().getEndDate()).toEqual(new Date("2024-12-25"));
        expect(booking.getGuestCount()).toBe(2);
        expect(booking.getTotalPrice()).toBe(1000);
        expect(booking.getStatus()).toBe("CONFIRMED");
    });

    it("deve lançar erro de validação ao faltar campos obrigatórios no BookingEntity", () => {
        const userEntity = new UserEntity();
        userEntity.id = "1";
        userEntity.name = "";

        const propertyEntity = new PropertyEntity();
        propertyEntity.id = "1";
        propertyEntity.name = "Casa de Praia";
        propertyEntity.description = "Uma bela casa na praia";
        propertyEntity.maxGuests = 4;
        propertyEntity.basePricePerNight = 200;

        const bookingEntity = new BookingEntity();
        bookingEntity.id = "1";
        bookingEntity.guest = userEntity;
        bookingEntity.property = propertyEntity;
        bookingEntity.startDate = new Date("2024-12-20");
        bookingEntity.endDate = new Date("2024-12-25");
        bookingEntity.guestCount = 2;
        bookingEntity.totalPrice = 1000;
        bookingEntity.status = "CONFIRMED";

        expect(() => {
            BookingMapper.toDomain(bookingEntity);
        }).toThrow("O nome é obrigatório");
    });

    it("deve converter Booking para BookingEntity corretamente", () => {
        const user = new User("1", "João Silva");
        const property = new Property(
            "1",
            "Casa de Praia",
            "Uma bela casa na praia",
            4,
            200
        );
        const dateRange = new DateRange(
            new Date("2024-12-20"),
            new Date("2024-12-25")
        );
        const booking = new Booking("1", property, user, dateRange, 2);

        const bookingEntity = BookingMapper.toPersistence(booking);

        expect(bookingEntity).toBeInstanceOf(BookingEntity);
        expect(bookingEntity.id).toBe("1");
        expect(bookingEntity.guest.id).toBe("1");
        expect(bookingEntity.guest.name).toBe("João Silva");
        expect(bookingEntity.property.id).toBe("1");
        expect(bookingEntity.property.name).toBe("Casa de Praia");
        expect(bookingEntity.startDate).toEqual(new Date("2024-12-20"));
        expect(bookingEntity.endDate).toEqual(new Date("2024-12-25"));
        expect(bookingEntity.guestCount).toBe(2);
        expect(bookingEntity.totalPrice).toBe(1000);
        expect(bookingEntity.status).toBe("CONFIRMED");
    });
});
