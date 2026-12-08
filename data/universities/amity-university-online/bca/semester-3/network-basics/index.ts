import { Subject } from '../../../../../types';
import { module_1_exploring_networks_and_network_types } from './module-1-exploring-networks-and-network-types';
import { module_2_network_protocols_and_communication } from './module-2-network-protocols-and-communication';
import { module_3_application_layer_and_transport_layer } from './module-3-application-layer-and-transport-layer';
import { module_4_network_layer_ip_addressing_and_subnetting } from './module-4-network-layer-ip-addressing-and-subnetting';
import { module_5_network_access_and_ethernet_technology } from './module-5-network-access-and-ethernet-technology';

export const network_basics: Subject = {
    id: "network-basics",
    name: "Network Basics",
    modules: [module_1_exploring_networks_and_network_types, module_2_network_protocols_and_communication, module_3_application_layer_and_transport_layer, module_4_network_layer_ip_addressing_and_subnetting, module_5_network_access_and_ethernet_technology]
};
