import { TrackingOrder } from '../types';

export const mockTrackingOrders: Record<string, TrackingOrder> = {
  "COBD-98241": {
    trackingId: "COBD-98241",
    orderNumber: "ORD-2026-8812",
    customerName: "Md. Tanzilur Rahman (Dhaka)",
    itemsCount: 14,
    totalWeightKg: 4.8,
    shippingType: "air",
    status: "dhaka_hub",
    estimatedDelivery: "23 Nov 2026, 04:00 PM",
    steps: [
      {
        title: "Order Placed & Confirmed",
        location: "China Online BD System",
        date: "14 Nov 2026, 11:20 AM",
        completed: true,
        description: "1st Advance payment received via bKash. 1688 wholesale order created."
      },
      {
        title: "Purchased from 1688 Supplier",
        location: "Guangzhou Factory",
        date: "15 Nov 2026, 02:45 PM",
        completed: true,
        description: "Supplier dispatched parcel to China Online BD warehouse via SF Express."
      },
      {
        title: "Arrived at China Warehouse",
        location: "China Online BD Hub, Guangzhou",
        date: "17 Nov 2026, 09:10 AM",
        completed: true,
        description: "QC inspection passed, weight measured (4.8 kg), barcoded and bagged."
      },
      {
        title: "Departed for Dhaka via Air Cargo",
        location: "Guangzhou Baiyun Int'l Airport (CAN)",
        date: "19 Nov 2026, 08:30 PM",
        completed: true,
        description: "Loaded onto flight CZ383 cargo hold bound for Hazrat Shahjalal Int'l Airport."
      },
      {
        title: "Customs Clearance Completed",
        location: "Dhaka Airport Freight Terminal",
        date: "20 Nov 2026, 03:15 PM",
        completed: true,
        description: "Customs declaration cleared, duty & VAT settled by China Online BD clearing team."
      },
      {
        title: "Arrived at Dhaka Sorting Hub",
        location: "Uttara Sector 4 Hub, Dhaka",
        date: "21 Nov 2026, 01:40 PM",
        completed: true,
        current: true,
        description: "Ready for local delivery handover (Pathao/Steadfast) or office collection."
      },
      {
        title: "Out for Doorstep Delivery",
        location: "Destination Address",
        date: "Pending",
        completed: false,
        description: "Courier rider assigned for final mile delivery."
      }
    ]
  },
  "COBD-77154": {
    trackingId: "COBD-77154",
    orderNumber: "ORD-2026-7750",
    customerName: "Sharmin Sultana (Chittagong)",
    itemsCount: 65,
    totalWeightKg: 42.5,
    shippingType: "sea",
    status: "in_transit",
    estimatedDelivery: "02 Dec 2026",
    steps: [
      {
        title: "Order Placed & Confirmed",
        location: "China Online BD System",
        date: "02 Nov 2026, 04:10 PM",
        completed: true,
        description: "Wholesale jewelry and clothing order confirmed with 1st payment."
      },
      {
        title: "Arrived at Yiwu Warehouse",
        location: "Yiwu Logistics Center, China",
        date: "05 Nov 2026, 11:00 AM",
        completed: true,
        description: "Cartons consolidated, strapped, and assigned Sea shipping mark."
      },
      {
        title: "Container Loaded & Vessel Departed",
        location: "Ningbo-Zhoushan Port",
        date: "10 Nov 2026, 06:00 AM",
        completed: true,
        current: true,
        description: "Container vessel sailing to Chittagong Port (Bay of Bengal)."
      },
      {
        title: "Chittagong Port Customs Clearance",
        location: "Chittagong Port Container Terminal",
        date: "Pending",
        completed: false,
        description: "Bill of Lading clearance and inspection."
      },
      {
        title: "Arrived at Dhaka Warehouse",
        location: "Uttara Central Hub",
        date: "Pending",
        completed: false,
        description: "Sorting and weighing for 2nd payment."
      }
    ]
  }
};
