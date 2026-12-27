import type { Locale } from "@/lib/i18n/translations";

export type StructurePartnerOffersCopy = {
  /** Plain sentence; brand names are linked in the component. */
  leadBeforeBooking: string;
  leadBetween: string;
  leadAfterExpedia: string;
  leadTail: string;
  bookingLabel: string;
  expediaLabel: string;
  ariaLabel: string;
};

export function getStructurePartnerOffersCopy(locale: Locale): StructurePartnerOffersCopy {
  if (locale === "en") {
    return {
      leadBeforeBooking: "We are partners of ",
      leadBetween: " and ",
      leadAfterExpedia:
        ": you can book with us and use our partner offers for stays and travel deals",
      leadTail: ".",
      bookingLabel: "Booking.com",
      expediaLabel: "Expedia",
      ariaLabel: "Booking.com and Expedia partner offers",
    };
  }
  return {
    leadBeforeBooking: "Siamo partner di ",
    leadBetween: " ed ",
    leadAfterExpedia:
      ": puoi prenotare con noi e approfittare delle nostre offerte partner per soggiorni e viaggi",
    leadTail: ".",
    bookingLabel: "Booking.com",
    expediaLabel: "Expedia",
    ariaLabel: "Offerte partner Booking.com ed Expedia",
  };
}