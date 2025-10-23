export interface SearchHotelItem {
  id: string;
  hid: number;
  name: string;
  region_id: string;
}
export interface SearchRegionItem {
  id: string;
  name: string;
  type: string;
  country_code: string;
}
export interface AutoCompleteResponse {
  data: {
    data: {
      hotels: SearchHotelItem[];
      regions: SearchRegionItem[];
    };
  };
}

export interface SearchHotelParams {
  checkin: string;
  checkout: string;
  residency: string;
  language: string;
  guests: [
    {
      adults: number;
      children: number[];
    },
  ];
  currency: string;
}

export interface SearchHotelByHidParams extends SearchHotelParams {
  ids: string[];
}

export interface SearchHotelByRegionIdParams extends SearchHotelParams {
  region_id: number | string;
}
export interface HotelItem {
  match_hash: string;
  search_hash: string | null;
  daily_prices: string[];
  meal: string;
  meal_data: {
    value: string;
    has_breakfast: boolean;
    no_child_meal: boolean;
  };
  payment_options: {
    payment_types: {
      amount: string;
      show_amount: string;
      currency_code: string;
      show_currency_code: string;
      by: string | null;
      is_need_credit_card_data: boolean;
      is_need_cvc: boolean;
      type: string;
      vat_data: {
        included: boolean;
        applied: boolean;
        amount: string;
        currency_code: string;
        value: string;
      };
      tax_data: {
        taxes: [
          {
            name: string;
            included_by_supplier: boolean;
            amount: string;
            currency_code: string;
          },
        ];
      };
      perks: {};
      commission_info: {
        show: {
          amount_gross: string;
          amount_net: string;
          amount_commission: string;
        };
        charge: {
          amount_gross: string;
          amount_net: string;
          amount_commission: string;
        };
      };
      cancellation_penalties: {
        policies: [
          {
            start_at: null;
            end_at: null;
            amount_charge: string;
            amount_show: string;
            commission_info: {
              show: {
                amount_gross: string;
                amount_net: string;
                amount_commission: string;
              };
              charge: {
                amount_gross: string;
                amount_net: string;
                amount_commission: string;
              };
            };
          },
        ];
        free_cancellation_before: string | null;
      };
      recommended_price: string | null;
    }[];
  };
  bar_rate_price_data: string | null;
  rg_ext: {
    class: number;
    quality: number;
    sex: number;
    bathroom: number;
    bedding: number;
    family: number;
    capacity: number;
    club: number;
    bedrooms: number;
    balcony: number;
    view: number;
    floor: number;
  };
  room_name: string;
  room_name_info: number | null;
  serp_filters: number[];
  sell_price_limits: string | null;
  allotment: 1;
  amenities_data: string[];
  any_residency: boolean;
  deposit: string | null;
  no_show: string | null;
  room_data_trans: {
    main_room_type: string;
    main_name: string;
    bathroom: string | null;
    bedding_type: string;
    misc_room_type: string;
  };
  legal_info: null;
}
