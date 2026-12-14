var wms_layers = [];


        var lyr_Carto_0 = new ol.layer.Tile({
            'title': 'Carto',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_3usm_1_0d7e153a37374395c55bee13'
            })
        });
var format_Togstationer_1 = new ol.format.GeoJSON();
var features_Togstationer_1 = format_Togstationer_1.readFeatures(json_Togstationer_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Togstationer_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Togstationer_1.addFeatures(features_Togstationer_1);
var lyr_Togstationer_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Togstationer_1, 
                style: style_Togstationer_1,
                popuplayertitle: 'Togstationer',
                interactive: true,
                title: '<img src="styles/legend/Togstationer_1.png" /> Togstationer'
            });
var format_Folkeskoler_2 = new ol.format.GeoJSON();
var features_Folkeskoler_2 = format_Folkeskoler_2.readFeatures(json_Folkeskoler_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Folkeskoler_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Folkeskoler_2.addFeatures(features_Folkeskoler_2);
var lyr_Folkeskoler_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Folkeskoler_2, 
                style: style_Folkeskoler_2,
                popuplayertitle: 'Folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/Folkeskoler_2.png" /> Folkeskoler'
            });

lyr_Carto_0.setVisible(true);lyr_Togstationer_1.setVisible(true);lyr_Folkeskoler_2.setVisible(true);
var layersList = [lyr_Carto_0,lyr_Togstationer_1,lyr_Folkeskoler_2];
lyr_Togstationer_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Folkeskoler_2.set('fieldAliases', {'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Togstationer_1.set('fieldImages', {'id': 'Hidden', 'Name': 'TextEdit', 'description': 'Hidden', 'timestamp': 'Hidden', 'begin': 'Hidden', 'end': 'Hidden', 'altitudeMode': 'Hidden', 'tessellate': 'Hidden', 'extrude': 'Hidden', 'visibility': 'Hidden', 'drawOrder': 'Hidden', 'icon': 'Hidden', });
lyr_Folkeskoler_2.set('fieldImages', {'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_Togstationer_1.set('fieldLabels', {'Name': 'no label', });
lyr_Folkeskoler_2.set('fieldLabels', {'Skolenavn': 'no label', 'Adresse': 'no label', 'By': 'no label', 'Hjemmeside': 'no label', });
lyr_Folkeskoler_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});