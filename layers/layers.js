var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LimiteMunicipal_3 = new ol.format.GeoJSON();
var features_LimiteMunicipal_3 = format_LimiteMunicipal_3.readFeatures(json_LimiteMunicipal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteMunicipal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteMunicipal_3.addFeatures(features_LimiteMunicipal_3);
var lyr_LimiteMunicipal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteMunicipal_3, 
                style: style_LimiteMunicipal_3,
                popuplayertitle: 'Limite Municipal',
                interactive: true,
                title: '<img src="styles/legend/LimiteMunicipal_3.png" /> Limite Municipal'
            });
var format_IPIluminaoPblica_4 = new ol.format.GeoJSON();
var features_IPIluminaoPblica_4 = format_IPIluminaoPblica_4.readFeatures(json_IPIluminaoPblica_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IPIluminaoPblica_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IPIluminaoPblica_4.addFeatures(features_IPIluminaoPblica_4);
var lyr_IPIluminaoPblica_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IPIluminaoPblica_4, 
                style: style_IPIluminaoPblica_4,
                popuplayertitle: 'IP-Iluminação Pública',
                interactive: true,
                title: '<img src="styles/legend/IPIluminaoPblica_4.png" /> IP-Iluminação Pública'
            });
var format_DrenagensExistentes_5 = new ol.format.GeoJSON();
var features_DrenagensExistentes_5 = format_DrenagensExistentes_5.readFeatures(json_DrenagensExistentes_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DrenagensExistentes_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DrenagensExistentes_5.addFeatures(features_DrenagensExistentes_5);
var lyr_DrenagensExistentes_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DrenagensExistentes_5, 
                style: style_DrenagensExistentes_5,
                popuplayertitle: 'Drenagens Existentes',
                interactive: true,
    title: 'Drenagens Existentes<br />\
    <img src="styles/legend/DrenagensExistentes_5_0.png" /> BACIA CONTENCAO<br />\
    <img src="styles/legend/DrenagensExistentes_5_1.png" /> CAIXA<br />\
    <img src="styles/legend/DrenagensExistentes_5_2.png" /> DISSIPADOR<br />' });
var format_DrenagensExistentes_6 = new ol.format.GeoJSON();
var features_DrenagensExistentes_6 = format_DrenagensExistentes_6.readFeatures(json_DrenagensExistentes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DrenagensExistentes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DrenagensExistentes_6.addFeatures(features_DrenagensExistentes_6);
var lyr_DrenagensExistentes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DrenagensExistentes_6, 
                style: style_DrenagensExistentes_6,
                popuplayertitle: 'Drenagens Existentes',
                interactive: true,
    title: 'Drenagens Existentes<br />\
    <img src="styles/legend/DrenagensExistentes_6_0.png" /> BACIA CONTENCAO<br />\
    <img src="styles/legend/DrenagensExistentes_6_1.png" /> BOCA DE LOBO<br />\
    <img src="styles/legend/DrenagensExistentes_6_2.png" /> CAIXA<br />\
    <img src="styles/legend/DrenagensExistentes_6_3.png" /> CANALETA<br />\
    <img src="styles/legend/DrenagensExistentes_6_4.png" /> DIAMETRO 1000<br />\
    <img src="styles/legend/DrenagensExistentes_6_5.png" /> DIAMETRO 1200<br />\
    <img src="styles/legend/DrenagensExistentes_6_6.png" /> DIAMETRO 1500<br />\
    <img src="styles/legend/DrenagensExistentes_6_7.png" /> DIAMETRO 400<br />\
    <img src="styles/legend/DrenagensExistentes_6_8.png" /> DIAMETRO 600<br />\
    <img src="styles/legend/DrenagensExistentes_6_9.png" /> DIAMETRO 800<br />\
    <img src="styles/legend/DrenagensExistentes_6_10.png" /> DISSIPADOR<br />\
    <img src="styles/legend/DrenagensExistentes_6_11.png" /> PV<br />' });
var format_Drenagens_7 = new ol.format.GeoJSON();
var features_Drenagens_7 = format_Drenagens_7.readFeatures(json_Drenagens_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Drenagens_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drenagens_7.addFeatures(features_Drenagens_7);
var lyr_Drenagens_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drenagens_7, 
                style: style_Drenagens_7,
                popuplayertitle: 'Drenagens',
                interactive: true,
    title: 'Drenagens<br />\
    <img src="styles/legend/Drenagens_7_0.png" /> BACIA CONTENCAO<br />\
    <img src="styles/legend/Drenagens_7_1.png" /> CAIXA<br />\
    <img src="styles/legend/Drenagens_7_2.png" /> DISSIPADOR<br />' });
var format_Drenagens_8 = new ol.format.GeoJSON();
var features_Drenagens_8 = format_Drenagens_8.readFeatures(json_Drenagens_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Drenagens_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drenagens_8.addFeatures(features_Drenagens_8);
var lyr_Drenagens_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drenagens_8, 
                style: style_Drenagens_8,
                popuplayertitle: 'Drenagens',
                interactive: true,
    title: 'Drenagens<br />\
    <img src="styles/legend/Drenagens_8_0.png" /> BACIA CONTENCAO<br />\
    <img src="styles/legend/Drenagens_8_1.png" /> BOCA DE LOBO<br />\
    <img src="styles/legend/Drenagens_8_2.png" /> CAIXA<br />\
    <img src="styles/legend/Drenagens_8_3.png" /> CANALETA<br />\
    <img src="styles/legend/Drenagens_8_4.png" /> DIAMETRO 1000<br />\
    <img src="styles/legend/Drenagens_8_5.png" /> DIAMETRO 1200<br />\
    <img src="styles/legend/Drenagens_8_6.png" /> DIAMETRO 1500<br />\
    <img src="styles/legend/Drenagens_8_7.png" /> DIAMETRO 400<br />\
    <img src="styles/legend/Drenagens_8_8.png" /> DIAMETRO 600<br />\
    <img src="styles/legend/Drenagens_8_9.png" /> DIAMETRO 800<br />\
    <img src="styles/legend/Drenagens_8_10.png" /> DISSIPADOR<br />\
    <img src="styles/legend/Drenagens_8_11.png" /> PV<br />' });
var format_S_S_9 = new ol.format.GeoJSON();
var features_S_S_9 = format_S_S_9.readFeatures(json_S_S_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_S_S_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_S_S_9.addFeatures(features_S_S_9);
var lyr_S_S_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_S_S_9, 
                style: style_S_S_9,
                popuplayertitle: 'S_S',
                interactive: true,
                title: '<img src="styles/legend/S_S_9.png" /> S_S'
            });
var format_S_C_10 = new ol.format.GeoJSON();
var features_S_C_10 = format_S_C_10.readFeatures(json_S_C_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_S_C_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_S_C_10.addFeatures(features_S_C_10);
var lyr_S_C_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_S_C_10, 
                style: style_S_C_10,
                popuplayertitle: 'S_C',
                interactive: true,
                title: '<img src="styles/legend/S_C_10.png" /> S_C'
            });
var format_R_R_11 = new ol.format.GeoJSON();
var features_R_R_11 = format_R_R_11.readFeatures(json_R_R_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_R_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_R_11.addFeatures(features_R_R_11);
var lyr_R_R_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_R_11, 
                style: style_R_R_11,
                popuplayertitle: 'R_R',
                interactive: true,
                title: '<img src="styles/legend/R_R_11.png" /> R_R'
            });
var format_R_ID_12 = new ol.format.GeoJSON();
var features_R_ID_12 = format_R_ID_12.readFeatures(json_R_ID_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_ID_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_ID_12.addFeatures(features_R_ID_12);
var lyr_R_ID_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_ID_12, 
                style: style_R_ID_12,
                popuplayertitle: 'R_ID',
                interactive: true,
                title: '<img src="styles/legend/R_ID_12.png" /> R_ID'
            });
var format_R_I_13 = new ol.format.GeoJSON();
var features_R_I_13 = format_R_I_13.readFeatures(json_R_I_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_I_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_I_13.addFeatures(features_R_I_13);
var lyr_R_I_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_I_13, 
                style: style_R_I_13,
                popuplayertitle: 'R_I',
                interactive: true,
                title: '<img src="styles/legend/R_I_13.png" /> R_I'
            });
var format_R_ED_14 = new ol.format.GeoJSON();
var features_R_ED_14 = format_R_ED_14.readFeatures(json_R_ED_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_ED_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_ED_14.addFeatures(features_R_ED_14);
var lyr_R_ED_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_ED_14, 
                style: style_R_ED_14,
                popuplayertitle: 'R_ED',
                interactive: true,
                title: '<img src="styles/legend/R_ED_14.png" /> R_ED'
            });
var format_R_E_15 = new ol.format.GeoJSON();
var features_R_E_15 = format_R_E_15.readFeatures(json_R_E_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_E_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_E_15.addFeatures(features_R_E_15);
var lyr_R_E_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_E_15, 
                style: style_R_E_15,
                popuplayertitle: 'R_E',
                interactive: true,
                title: '<img src="styles/legend/R_E_15.png" /> R_E'
            });
var format_R_CD_16 = new ol.format.GeoJSON();
var features_R_CD_16 = format_R_CD_16.readFeatures(json_R_CD_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_CD_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_CD_16.addFeatures(features_R_CD_16);
var lyr_R_CD_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_CD_16, 
                style: style_R_CD_16,
                popuplayertitle: 'R_CD',
                interactive: true,
                title: '<img src="styles/legend/R_CD_16.png" /> R_CD'
            });
var format_R_C_17 = new ol.format.GeoJSON();
var features_R_C_17 = format_R_C_17.readFeatures(json_R_C_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R_C_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R_C_17.addFeatures(features_R_C_17);
var lyr_R_C_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R_C_17, 
                style: style_R_C_17,
                popuplayertitle: 'R_C',
                interactive: true,
                title: '<img src="styles/legend/R_C_17.png" /> R_C'
            });
var format_A_ADU_EXIST_18 = new ol.format.GeoJSON();
var features_A_ADU_EXIST_18 = format_A_ADU_EXIST_18.readFeatures(json_A_ADU_EXIST_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_ADU_EXIST_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_ADU_EXIST_18.addFeatures(features_A_ADU_EXIST_18);
var lyr_A_ADU_EXIST_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_ADU_EXIST_18, 
                style: style_A_ADU_EXIST_18,
                popuplayertitle: 'A_ADU_EXIST',
                interactive: true,
                title: '<img src="styles/legend/A_ADU_EXIST_18.png" /> A_ADU_EXIST'
            });
var format_A_ADU_ABAND_19 = new ol.format.GeoJSON();
var features_A_ADU_ABAND_19 = format_A_ADU_ABAND_19.readFeatures(json_A_ADU_ABAND_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_ADU_ABAND_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_ADU_ABAND_19.addFeatures(features_A_ADU_ABAND_19);
var lyr_A_ADU_ABAND_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_ADU_ABAND_19, 
                style: style_A_ADU_ABAND_19,
                popuplayertitle: 'A_ADU_ABAND',
                interactive: true,
                title: '<img src="styles/legend/A_ADU_ABAND_19.png" /> A_ADU_ABAND'
            });
var format_A_ADU_PROJ_20 = new ol.format.GeoJSON();
var features_A_ADU_PROJ_20 = format_A_ADU_PROJ_20.readFeatures(json_A_ADU_PROJ_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_ADU_PROJ_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_ADU_PROJ_20.addFeatures(features_A_ADU_PROJ_20);
var lyr_A_ADU_PROJ_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_ADU_PROJ_20, 
                style: style_A_ADU_PROJ_20,
                popuplayertitle: 'A_ADU_PROJ',
                interactive: true,
                title: '<img src="styles/legend/A_ADU_PROJ_20.png" /> A_ADU_PROJ'
            });
var format_A_ELEMENTO_2_21 = new ol.format.GeoJSON();
var features_A_ELEMENTO_2_21 = format_A_ELEMENTO_2_21.readFeatures(json_A_ELEMENTO_2_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_ELEMENTO_2_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_ELEMENTO_2_21.addFeatures(features_A_ELEMENTO_2_21);
var lyr_A_ELEMENTO_2_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_ELEMENTO_2_21, 
                style: style_A_ELEMENTO_2_21,
                popuplayertitle: 'A_ELEMENTO_2',
                interactive: true,
                title: '<img src="styles/legend/A_ELEMENTO_2_21.png" /> A_ELEMENTO_2'
            });
var format_A_ELEMENTO_1_22 = new ol.format.GeoJSON();
var features_A_ELEMENTO_1_22 = format_A_ELEMENTO_1_22.readFeatures(json_A_ELEMENTO_1_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_ELEMENTO_1_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_ELEMENTO_1_22.addFeatures(features_A_ELEMENTO_1_22);
var lyr_A_ELEMENTO_1_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_ELEMENTO_1_22, 
                style: style_A_ELEMENTO_1_22,
                popuplayertitle: 'A_ELEMENTO_1',
                interactive: true,
                title: '<img src="styles/legend/A_ELEMENTO_1_22.png" /> A_ELEMENTO_1'
            });
var format_A_REDE_ABAND_23 = new ol.format.GeoJSON();
var features_A_REDE_ABAND_23 = format_A_REDE_ABAND_23.readFeatures(json_A_REDE_ABAND_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_REDE_ABAND_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_REDE_ABAND_23.addFeatures(features_A_REDE_ABAND_23);
var lyr_A_REDE_ABAND_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_REDE_ABAND_23, 
                style: style_A_REDE_ABAND_23,
                popuplayertitle: 'A_REDE_ABAND',
                interactive: true,
                title: '<img src="styles/legend/A_REDE_ABAND_23.png" /> A_REDE_ABAND'
            });
var format_ABASTECIMENTO_24 = new ol.format.GeoJSON();
var features_ABASTECIMENTO_24 = format_ABASTECIMENTO_24.readFeatures(json_ABASTECIMENTO_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ABASTECIMENTO_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ABASTECIMENTO_24.addFeatures(features_ABASTECIMENTO_24);
var lyr_ABASTECIMENTO_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ABASTECIMENTO_24, 
                style: style_ABASTECIMENTO_24,
                popuplayertitle: 'ABASTECIMENTO',
                interactive: true,
                title: '<img src="styles/legend/ABASTECIMENTO_24.png" /> ABASTECIMENTO'
            });
var format_ZONAPRESSAO_25 = new ol.format.GeoJSON();
var features_ZONAPRESSAO_25 = format_ZONAPRESSAO_25.readFeatures(json_ZONAPRESSAO_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZONAPRESSAO_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONAPRESSAO_25.addFeatures(features_ZONAPRESSAO_25);
var lyr_ZONAPRESSAO_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONAPRESSAO_25, 
                style: style_ZONAPRESSAO_25,
                popuplayertitle: 'ZONAPRESSAO',
                interactive: true,
                title: '<img src="styles/legend/ZONAPRESSAO_25.png" /> ZONAPRESSAO'
            });
var format_A_REDE_EXIST_26 = new ol.format.GeoJSON();
var features_A_REDE_EXIST_26 = format_A_REDE_EXIST_26.readFeatures(json_A_REDE_EXIST_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_A_REDE_EXIST_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_A_REDE_EXIST_26.addFeatures(features_A_REDE_EXIST_26);
var lyr_A_REDE_EXIST_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_A_REDE_EXIST_26, 
                style: style_A_REDE_EXIST_26,
                popuplayertitle: 'A_REDE_EXIST',
                interactive: true,
                title: '<img src="styles/legend/A_REDE_EXIST_26.png" /> A_REDE_EXIST'
            });
var group_Cadastrodegua2025 = new ol.layer.Group({
                                layers: [lyr_A_ADU_EXIST_18,lyr_A_ADU_ABAND_19,lyr_A_ADU_PROJ_20,lyr_A_ELEMENTO_2_21,lyr_A_ELEMENTO_1_22,lyr_A_REDE_ABAND_23,lyr_ABASTECIMENTO_24,lyr_ZONAPRESSAO_25,lyr_A_REDE_EXIST_26,],
                                fold: 'close',
                                title: 'Cadastro de Água 2025'});
var group_CadastrodeEsgoto2023 = new ol.layer.Group({
                                layers: [lyr_S_S_9,lyr_S_C_10,lyr_R_R_11,lyr_R_ID_12,lyr_R_I_13,lyr_R_ED_14,lyr_R_E_15,lyr_R_CD_16,lyr_R_C_17,],
                                fold: 'close',
                                title: 'Cadastro de Esgoto 2023'});
var group_Drenagem = new ol.layer.Group({
                                layers: [lyr_DrenagensExistentes_5,lyr_DrenagensExistentes_6,lyr_Drenagens_7,lyr_Drenagens_8,],
                                fold: 'close',
                                title: 'Drenagem'});
var group_IluminaoPblica = new ol.layer.Group({
                                layers: [lyr_IPIluminaoPblica_4,],
                                fold: 'close',
                                title: 'Iluminação Pública'});
var group_ZonaCartogrficaMapaBase = new ol.layer.Group({
                                layers: [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_LimiteMunicipal_3,],
                                fold: 'close',
                                title: 'Zona Cartográfica / Mapa Base'});

lyr_GoogleRoad_0.setVisible(false);lyr_GoogleHybrid_1.setVisible(false);lyr_GoogleSatellite_2.setVisible(true);lyr_LimiteMunicipal_3.setVisible(true);lyr_IPIluminaoPblica_4.setVisible(false);lyr_DrenagensExistentes_5.setVisible(false);lyr_DrenagensExistentes_6.setVisible(false);lyr_Drenagens_7.setVisible(false);lyr_Drenagens_8.setVisible(false);lyr_S_S_9.setVisible(false);lyr_S_C_10.setVisible(false);lyr_R_R_11.setVisible(false);lyr_R_ID_12.setVisible(false);lyr_R_I_13.setVisible(false);lyr_R_ED_14.setVisible(false);lyr_R_E_15.setVisible(false);lyr_R_CD_16.setVisible(false);lyr_R_C_17.setVisible(false);lyr_A_ADU_EXIST_18.setVisible(false);lyr_A_ADU_ABAND_19.setVisible(false);lyr_A_ADU_PROJ_20.setVisible(false);lyr_A_ELEMENTO_2_21.setVisible(false);lyr_A_ELEMENTO_1_22.setVisible(false);lyr_A_REDE_ABAND_23.setVisible(false);lyr_ABASTECIMENTO_24.setVisible(false);lyr_ZONAPRESSAO_25.setVisible(false);lyr_A_REDE_EXIST_26.setVisible(false);
var layersList = [group_ZonaCartogrficaMapaBase,group_IluminaoPblica,group_Drenagem,group_CadastrodeEsgoto2023,group_Cadastrodegua2025];
lyr_LimiteMunicipal_3.set('fieldAliases', {'fid': 'fid', 'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIA': 'CD_REGIA', 'NM_REGIA': 'NM_REGIA', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCU': 'CD_CONCU', 'NM_CONCU': 'NM_CONCU', 'AREA_KM2': 'AREA_KM2', });
lyr_IPIluminaoPblica_4.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', 'Município': 'Município', 'Coord UTM X': 'Coord UTM X', 'Coord UTM Y': 'Coord UTM Y', 'Legenda': 'Legenda', 'Instalação': 'Instalação', 'Quantidade de Luminárias': 'Quantidade de Luminárias', 'Lâmpadas por Luminária': 'Lâmpadas por Luminária', 'Tipo de Braço': 'Tipo de Braço', 'Tipo de Lâmpada': 'Tipo de Lâmpada', 'Potência da Lâmpada W': 'Potência da Lâmpada W', 'Reator (W)': 'Reator (W)', 'Tipo de Luminária': 'Tipo de Luminária', 'Anota': 'Anota', });
lyr_DrenagensExistentes_5.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_DrenagensExistentes_6.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_Drenagens_7.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_Drenagens_8.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_S_S_9.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_S_C_10.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_R_11.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_ID_12.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_I_13.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_ED_14.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_E_15.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_CD_16.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_R_C_17.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_ADU_EXIST_18.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_ADU_ABAND_19.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_ADU_PROJ_20.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_ELEMENTO_2_21.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_ELEMENTO_1_22.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_REDE_ABAND_23.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_ABASTECIMENTO_24.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_ZONAPRESSAO_25.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_A_REDE_EXIST_26.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_LimiteMunicipal_3.set('fieldImages', {'fid': 'TextEdit', 'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIA': 'TextEdit', 'NM_REGIA': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCU': 'TextEdit', 'NM_CONCU': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_IPIluminaoPblica_4.set('fieldImages', {'fid': 'TextEdit', 'Id': 'Range', 'Município': 'TextEdit', 'Coord UTM X': 'TextEdit', 'Coord UTM Y': 'TextEdit', 'Legenda': 'TextEdit', 'Instalação': 'TextEdit', 'Quantidade de Luminárias': 'Range', 'Lâmpadas por Luminária': 'TextEdit', 'Tipo de Braço': 'TextEdit', 'Tipo de Lâmpada': 'TextEdit', 'Potência da Lâmpada W': 'TextEdit', 'Reator (W)': 'Range', 'Tipo de Luminária': 'TextEdit', 'Anota': 'TextEdit', });
lyr_DrenagensExistentes_5.set('fieldImages', {'fid': '', 'layer': '', });
lyr_DrenagensExistentes_6.set('fieldImages', {'fid': '', 'layer': '', });
lyr_Drenagens_7.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', });
lyr_Drenagens_8.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', });
lyr_S_S_9.set('fieldImages', {'fid': '', 'layer': '', });
lyr_S_C_10.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_R_11.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_ID_12.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_I_13.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_ED_14.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_E_15.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_CD_16.set('fieldImages', {'fid': '', 'layer': '', });
lyr_R_C_17.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_ADU_EXIST_18.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_ADU_ABAND_19.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_ADU_PROJ_20.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_ELEMENTO_2_21.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_ELEMENTO_1_22.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_REDE_ABAND_23.set('fieldImages', {'fid': '', 'layer': '', });
lyr_ABASTECIMENTO_24.set('fieldImages', {'fid': '', 'layer': '', });
lyr_ZONAPRESSAO_25.set('fieldImages', {'fid': '', 'layer': '', });
lyr_A_REDE_EXIST_26.set('fieldImages', {'fid': '', 'layer': '', });
lyr_LimiteMunicipal_3.set('fieldLabels', {'fid': 'hidden field', 'CD_MUN': 'hidden field', 'NM_MUN': 'inline label - visible with data', 'CD_RGI': 'hidden field', 'NM_RGI': 'hidden field', 'CD_RGINT': 'hidden field', 'NM_RGINT': 'hidden field', 'CD_UF': 'hidden field', 'NM_UF': 'hidden field', 'SIGLA_UF': 'hidden field', 'CD_REGIA': 'hidden field', 'NM_REGIA': 'hidden field', 'SIGLA_RG': 'hidden field', 'CD_CONCU': 'hidden field', 'NM_CONCU': 'hidden field', 'AREA_KM2': 'hidden field', });
lyr_IPIluminaoPblica_4.set('fieldLabels', {'fid': 'hidden field', 'Id': 'hidden field', 'Município': 'inline label - visible with data', 'Coord UTM X': 'hidden field', 'Coord UTM Y': 'hidden field', 'Legenda': 'inline label - visible with data', 'Instalação': 'inline label - visible with data', 'Quantidade de Luminárias': 'inline label - visible with data', 'Lâmpadas por Luminária': 'inline label - visible with data', 'Tipo de Braço': 'inline label - visible with data', 'Tipo de Lâmpada': 'inline label - visible with data', 'Potência da Lâmpada W': 'inline label - visible with data', 'Reator (W)': 'inline label - visible with data', 'Tipo de Luminária': 'inline label - visible with data', 'Anota': 'inline label - visible with data', });
lyr_DrenagensExistentes_5.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_DrenagensExistentes_6.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_Drenagens_7.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_Drenagens_8.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_S_S_9.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_S_C_10.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_R_11.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_ID_12.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_I_13.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_ED_14.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_E_15.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_CD_16.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_R_C_17.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_ADU_EXIST_18.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_ADU_ABAND_19.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_ADU_PROJ_20.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_ELEMENTO_2_21.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_ELEMENTO_1_22.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_REDE_ABAND_23.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_ABASTECIMENTO_24.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_ZONAPRESSAO_25.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_REDE_EXIST_26.set('fieldLabels', {'fid': 'hidden field', 'layer': 'inline label - visible with data', });
lyr_A_REDE_EXIST_26.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});