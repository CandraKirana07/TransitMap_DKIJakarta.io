var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Openstreetmaptracks_1 = new ol.layer.Tile({
            'title': 'Openstreetmap tracks',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://gps-a.tile.openstreetmap.org/lines/{z}/{x}/{y}.png'
            })
        });
var format_JalurTransjakarta_2 = new ol.format.GeoJSON();
var features_JalurTransjakarta_2 = format_JalurTransjakarta_2.readFeatures(json_JalurTransjakarta_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurTransjakarta_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurTransjakarta_2.addFeatures(features_JalurTransjakarta_2);
var lyr_JalurTransjakarta_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurTransjakarta_2, 
                style: style_JalurTransjakarta_2,
                popuplayertitle: 'Jalur Transjakarta',
                interactive: true,
    title: 'Jalur Transjakarta<br />\
    <img src="styles/legend/JalurTransjakarta_2_0.png" /> KORIDOR 1 (BLOK M - KOTA)<br />\
    <img src="styles/legend/JalurTransjakarta_2_1.png" /> KORIDOR 2 (PULO GADUNG - HARMONI)<br />\
    <img src="styles/legend/JalurTransjakarta_2_2.png" /> KORIDOR 3 (KALIDERES - PASAR BARU)<br />\
    <img src="styles/legend/JalurTransjakarta_2_3.png" /> KORIDOR 4 (DUKUH ATAS - PULOGADUNG)<br />\
    <img src="styles/legend/JalurTransjakarta_2_4.png" /> KORIDOR 5 (ANCOL - KAMPUNG MELAYU)<br />\
    <img src="styles/legend/JalurTransjakarta_2_5.png" /> KORIDOR 6 (RAGUNAN - DUKUH ATAS)<br />\
    <img src="styles/legend/JalurTransjakarta_2_6.png" /> KORIDOR 7 (KAMPUNG MELAYU - KAMPUNG RAMBUTAN)<br />\
    <img src="styles/legend/JalurTransjakarta_2_7.png" /> KORIDOR 8 (HARMONI - LEBAK BULUS)<br />\
    <img src="styles/legend/JalurTransjakarta_2_8.png" /> KORIDOR 9 (PLUIT - PINANG RANTI)<br />\
    <img src="styles/legend/JalurTransjakarta_2_9.png" /> KORIDOR 10 (TANJUNG PRIOK - PGC 2)<br />\
    <img src="styles/legend/JalurTransjakarta_2_10.png" /> KORIDOR 11 (KAMPUNG MELAYU - PULO GEBANG)<br />\
    <img src="styles/legend/JalurTransjakarta_2_11.png" /> KORIDOR 12 (TANJUNG PRIOK - PENJARINGAN)<br />' });
var format_JalurKRL_3 = new ol.format.GeoJSON();
var features_JalurKRL_3 = format_JalurKRL_3.readFeatures(json_JalurKRL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurKRL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurKRL_3.addFeatures(features_JalurKRL_3);
var lyr_JalurKRL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurKRL_3, 
                style: style_JalurKRL_3,
                popuplayertitle: 'Jalur KRL',
                interactive: true,
    title: 'Jalur KRL<br />\
    <img src="styles/legend/JalurKRL_3_0.png" /> Bogor Line<br />\
    <img src="styles/legend/JalurKRL_3_1.png" /> Inner Loopline KRL<br />\
    <img src="styles/legend/JalurKRL_3_2.png" /> Jakarta Kota Line<br />\
    <img src="styles/legend/JalurKRL_3_3.png" /> Serpong Line<br />\
    <img src="styles/legend/JalurKRL_3_4.png" /> Soetta Line<br />\
    <img src="styles/legend/JalurKRL_3_5.png" /> Tangerang Line<br />\
    <img src="styles/legend/JalurKRL_3_6.png" /> Tanjung Priok Line<br />' });
var format_JalurMRT_4 = new ol.format.GeoJSON();
var features_JalurMRT_4 = format_JalurMRT_4.readFeatures(json_JalurMRT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurMRT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurMRT_4.addFeatures(features_JalurMRT_4);
var lyr_JalurMRT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurMRT_4, 
                style: style_JalurMRT_4,
                popuplayertitle: 'Jalur MRT',
                interactive: true,
                title: '<img src="styles/legend/JalurMRT_4.png" /> Jalur MRT'
            });
var format_JalurLRT_5 = new ol.format.GeoJSON();
var features_JalurLRT_5 = format_JalurLRT_5.readFeatures(json_JalurLRT_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurLRT_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurLRT_5.addFeatures(features_JalurLRT_5);
var lyr_JalurLRT_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurLRT_5, 
                style: style_JalurLRT_5,
                popuplayertitle: 'Jalur LRT',
                interactive: true,
                title: '<img src="styles/legend/JalurLRT_5.png" /> Jalur LRT'
            });
var format_HalteTransjakarta_6 = new ol.format.GeoJSON();
var features_HalteTransjakarta_6 = format_HalteTransjakarta_6.readFeatures(json_HalteTransjakarta_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteTransjakarta_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteTransjakarta_6.addFeatures(features_HalteTransjakarta_6);
var lyr_HalteTransjakarta_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteTransjakarta_6, 
                style: style_HalteTransjakarta_6,
                popuplayertitle: 'Halte Transjakarta',
                interactive: true,
                title: '<img src="styles/legend/HalteTransjakarta_6.png" /> Halte Transjakarta'
            });
var format_Stasiun_KRL_7 = new ol.format.GeoJSON();
var features_Stasiun_KRL_7 = format_Stasiun_KRL_7.readFeatures(json_Stasiun_KRL_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stasiun_KRL_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stasiun_KRL_7.addFeatures(features_Stasiun_KRL_7);
var lyr_Stasiun_KRL_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stasiun_KRL_7, 
                style: style_Stasiun_KRL_7,
                popuplayertitle: 'Stasiun_KRL',
                interactive: true,
                title: '<img src="styles/legend/Stasiun_KRL_7.png" /> Stasiun_KRL'
            });
var format_Stasiun_LRT_8 = new ol.format.GeoJSON();
var features_Stasiun_LRT_8 = format_Stasiun_LRT_8.readFeatures(json_Stasiun_LRT_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stasiun_LRT_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stasiun_LRT_8.addFeatures(features_Stasiun_LRT_8);
var lyr_Stasiun_LRT_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stasiun_LRT_8, 
                style: style_Stasiun_LRT_8,
                popuplayertitle: 'Stasiun_LRT',
                interactive: true,
                title: '<img src="styles/legend/Stasiun_LRT_8.png" /> Stasiun_LRT'
            });
var format_Stasiun_MRT_9 = new ol.format.GeoJSON();
var features_Stasiun_MRT_9 = format_Stasiun_MRT_9.readFeatures(json_Stasiun_MRT_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stasiun_MRT_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stasiun_MRT_9.addFeatures(features_Stasiun_MRT_9);
var lyr_Stasiun_MRT_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stasiun_MRT_9, 
                style: style_Stasiun_MRT_9,
                popuplayertitle: 'Stasiun_MRT',
                interactive: true,
                title: '<img src="styles/legend/Stasiun_MRT_9.png" /> Stasiun_MRT'
            });
var format_BatasAdministrasiKecamatan_10 = new ol.format.GeoJSON();
var features_BatasAdministrasiKecamatan_10 = format_BatasAdministrasiKecamatan_10.readFeatures(json_BatasAdministrasiKecamatan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKecamatan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKecamatan_10.addFeatures(features_BatasAdministrasiKecamatan_10);
var lyr_BatasAdministrasiKecamatan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKecamatan_10, 
                style: style_BatasAdministrasiKecamatan_10,
                popuplayertitle: 'Batas Administrasi Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKecamatan_10.png" /> Batas Administrasi Kecamatan'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_Openstreetmaptracks_1.setVisible(true);lyr_JalurTransjakarta_2.setVisible(true);lyr_JalurKRL_3.setVisible(true);lyr_JalurMRT_4.setVisible(true);lyr_JalurLRT_5.setVisible(true);lyr_HalteTransjakarta_6.setVisible(true);lyr_Stasiun_KRL_7.setVisible(true);lyr_Stasiun_LRT_8.setVisible(true);lyr_Stasiun_MRT_9.setVisible(true);lyr_BatasAdministrasiKecamatan_10.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_Openstreetmaptracks_1,lyr_JalurTransjakarta_2,lyr_JalurKRL_3,lyr_JalurMRT_4,lyr_JalurLRT_5,lyr_HalteTransjakarta_6,lyr_Stasiun_KRL_7,lyr_Stasiun_LRT_8,lyr_Stasiun_MRT_9,lyr_BatasAdministrasiKecamatan_10];
lyr_JalurTransjakarta_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KORIDOR': 'KORIDOR', 'JURUSAN': 'JURUSAN', 'Shape__Length': 'SHAPE.LEN', });
lyr_JalurKRL_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'Id', 'JALUR': 'Jalur', 'PANJANG': 'Panjang', 'KET': 'Ket', 'Shape__Length': 'SHAPE.LEN', });
lyr_JalurMRT_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'Id', 'KET': 'Ket', 'LUAS': 'Luas', 'PROGRES_KA': 'Progres_KA', 'PANJANG': 'Panjang', 'Shape__Length': 'SHAPE.LEN', });
lyr_JalurLRT_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'Id', 'PANJANG': 'Panjang', 'JALUR': 'Jalur', 'PROGRES_KA': 'Progres_KA', 'Shape__Length': 'SHAPE.LEN', });
lyr_HalteTransjakarta_6.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'NAMA': 'NAMA', 'JENIS': 'JENIS', 'KELURAHAN': 'KELURAHAN', 'KECAMATAN': 'KECAMATAN', 'KOTA_ADMIN': 'KOTA_ADMIN', 'ALAMAT': 'ALAMAT', 'NAMA_PENGI': 'NAMA_PENGI', 'TANGGAL_IN': 'TANGGAL_IN', 'KORIDOR': 'KORIDOR', });
lyr_Stasiun_KRL_7.set('fieldAliases', {'objectid': 'OBJECTID', 'namobj': 'namobj', 'kodkod': 'kodkod', 'lat': 'lat', 'lon': 'lon', 'operator': 'operator', 'wil_op': 'wil_op', 'daop_divre': 'daop_divre', 'kelas': 'kelas', 'status_ope': 'status_ope', 'idstop': 'idstop', 'kdeline': 'kdeline', });
lyr_Stasiun_LRT_8.set('fieldAliases', {'objectid': 'OBJECTID', 'name': 'Name', 'keterangan': 'Keterangan', 'latitude': 'Latitude', 'longitude': 'Longitude', 'status_fasilitas': 'Status_Fasilitas', 'idstop': 'idstop', 'kdeline': 'kdeline', });
lyr_Stasiun_MRT_9.set('fieldAliases', {'objectid': 'OBJECTID', 'nama_stasiun': 'Nama_Stasiun', 'latitude': 'Latitude', 'longitude': 'Longitude', 'status_fasilitas': 'Status_Fasilitas', 'keterangan': 'keterangan', 'idstop': 'idstop', 'kdeline': 'kdeline', });
lyr_BatasAdministrasiKecamatan_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKC': 'KECAMATAN', 'WADMKK': 'WILAYAH', 'KDCPUM': 'KODE_KECAMATAN', 'KDPKAB': 'KODE_WILAYAH', 'LUASWH': 'LUAS_WILAYAH_ha', 'SRS_ID': 'REFERENSI_SPASIAL', });
lyr_JalurTransjakarta_2.set('fieldImages', {'OBJECTID': '', 'KORIDOR': '', 'JURUSAN': '', 'Shape__Length': '', });
lyr_JalurKRL_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'JALUR': 'TextEdit', 'PANJANG': 'TextEdit', 'KET': 'TextEdit', 'Shape__Length': 'TextEdit', });
lyr_JalurMRT_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'KET': 'TextEdit', 'LUAS': 'TextEdit', 'PROGRES_KA': 'TextEdit', 'PANJANG': 'TextEdit', 'Shape__Length': 'TextEdit', });
lyr_JalurLRT_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'PANJANG': 'TextEdit', 'JALUR': 'TextEdit', 'PROGRES_KA': 'TextEdit', 'Shape__Length': 'TextEdit', });
lyr_HalteTransjakarta_6.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMA': 'TextEdit', 'JENIS': 'TextEdit', 'KELURAHAN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KOTA_ADMIN': 'TextEdit', 'ALAMAT': 'TextEdit', 'NAMA_PENGI': 'TextEdit', 'TANGGAL_IN': 'DateTime', 'KORIDOR': 'TextEdit', });
lyr_Stasiun_KRL_7.set('fieldImages', {'objectid': 'TextEdit', 'namobj': 'TextEdit', 'kodkod': 'TextEdit', 'lat': 'TextEdit', 'lon': 'TextEdit', 'operator': 'TextEdit', 'wil_op': 'TextEdit', 'daop_divre': 'TextEdit', 'kelas': 'TextEdit', 'status_ope': 'TextEdit', 'idstop': 'TextEdit', 'kdeline': 'TextEdit', });
lyr_Stasiun_LRT_8.set('fieldImages', {'objectid': 'TextEdit', 'name': 'TextEdit', 'keterangan': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'status_fasilitas': 'TextEdit', 'idstop': 'TextEdit', 'kdeline': 'TextEdit', });
lyr_Stasiun_MRT_9.set('fieldImages', {'objectid': 'TextEdit', 'nama_stasiun': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'status_fasilitas': 'TextEdit', 'keterangan': 'TextEdit', 'idstop': 'TextEdit', 'kdeline': 'TextEdit', });
lyr_BatasAdministrasiKecamatan_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDPKAB': 'TextEdit', 'LUASWH': 'TextEdit', 'SRS_ID': 'TextEdit', });
lyr_JalurTransjakarta_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'KORIDOR': 'inline label - always visible', 'JURUSAN': 'inline label - always visible', 'Shape__Length': 'inline label - always visible', });
lyr_JalurKRL_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'ID': 'inline label - always visible', 'JALUR': 'inline label - always visible', 'PANJANG': 'inline label - always visible', 'KET': 'inline label - always visible', 'Shape__Length': 'inline label - always visible', });
lyr_JalurMRT_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'ID': 'inline label - always visible', 'KET': 'inline label - always visible', 'LUAS': 'inline label - always visible', 'PROGRES_KA': 'inline label - always visible', 'PANJANG': 'inline label - always visible', 'Shape__Length': 'inline label - always visible', });
lyr_JalurLRT_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'ID': 'inline label - always visible', 'PANJANG': 'inline label - always visible', 'JALUR': 'inline label - always visible', 'PROGRES_KA': 'inline label - always visible', 'Shape__Length': 'inline label - always visible', });
lyr_HalteTransjakarta_6.set('fieldLabels', {'OBJECTID_1': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'NAMA': 'inline label - always visible', 'JENIS': 'inline label - always visible', 'KELURAHAN': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'KOTA_ADMIN': 'inline label - always visible', 'ALAMAT': 'inline label - always visible', 'NAMA_PENGI': 'inline label - always visible', 'TANGGAL_IN': 'inline label - always visible', 'KORIDOR': 'inline label - always visible', });
lyr_Stasiun_KRL_7.set('fieldLabels', {'objectid': 'inline label - always visible', 'namobj': 'inline label - always visible', 'kodkod': 'inline label - always visible', 'lat': 'inline label - always visible', 'lon': 'inline label - always visible', 'operator': 'inline label - always visible', 'wil_op': 'inline label - always visible', 'daop_divre': 'inline label - always visible', 'kelas': 'inline label - always visible', 'status_ope': 'inline label - always visible', 'idstop': 'inline label - always visible', 'kdeline': 'inline label - always visible', });
lyr_Stasiun_LRT_8.set('fieldLabels', {'objectid': 'inline label - always visible', 'name': 'inline label - always visible', 'keterangan': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longitude': 'inline label - always visible', 'status_fasilitas': 'inline label - always visible', 'idstop': 'inline label - always visible', 'kdeline': 'inline label - always visible', });
lyr_Stasiun_MRT_9.set('fieldLabels', {'objectid': 'inline label - always visible', 'nama_stasiun': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longitude': 'inline label - always visible', 'status_fasilitas': 'inline label - always visible', 'keterangan': 'inline label - always visible', 'idstop': 'inline label - always visible', 'kdeline': 'inline label - always visible', });
lyr_BatasAdministrasiKecamatan_10.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKC': 'inline label - always visible', 'WADMKK': 'no label', 'KDCPUM': 'no label', 'KDPKAB': 'no label', 'LUASWH': 'inline label - always visible', 'SRS_ID': 'no label', });
lyr_BatasAdministrasiKecamatan_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});