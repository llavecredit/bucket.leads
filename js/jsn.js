function json(json, collapsible = false) {
  var TEMPLATES = {
    item: '<div class="json_item"><div class="json_key">%KEY%</div><div class="json_value json_value-%TYPE%">%VALUE%</div></div>',
    itemCollapsible: '<label class="json_item json_item-collapsible"><input type="checkbox" class="json_toggle"/><div class="json_key">%KEY%</div><div class="json_value json_value-type-%TYPE%">%VALUE%</div>%CHILDREN%</label>',
    itemCollapsibleOpen: '<label class="json_item json_item-collapsible"><input type="checkbox" checked class="json_toggle"/><div class="json_key">%KEY%</div><div class="json_value json_value-type-%TYPE%">%VALUE%</div>%CHILDREN%</label>'
  };

  function createItem(key, value, type) {
    var element = TEMPLATES.item.replace('%KEY%', key);
    if (value == undefined) return "";
    if (type == 'string') {
      element = element.replace('%VALUE%', '"' + value + '"');
    } else {
      element = element.replace('%VALUE%', value);
    }
    element = element.replace('%TYPE%', type);
    return element;
  }

  function createCollapsibleItem(key, value, type, children) {
    var tpl = 'itemCollapsible';
    if (collapsible) {
      tpl = 'itemCollapsibleOpen';
    }
    var element = TEMPLATES[tpl].replace('%KEY%', key);
    element = element.replace('%VALUE%', type);
    element = element.replace('%TYPE%', type);
    element = element.replace('%CHILDREN%', children);
    return element;
  }

  function handleChildren(key, value, type) {
    var html = '';
    for (var item in value) {
      var _key = item,
        _val = value[item];
      html += handleItem(_key, _val);
    }
    return createCollapsibleItem(key, value, type, html);
  }

  function handleItem(key, value) {
    var type = typeof value;
    if (typeof value === 'object') {
      return handleChildren(key, value, "");
    }
    return createItem(key, value, type);
  }

  function parseObject(obj) {
    _result = '<div class="json">';
    for (var item in obj) {
      var key = item,
        value = obj[item];
      _result += handleItem(key, value);
    }
    _result += '</div>';
    return _result;
  }
  return parseObject(json);
};