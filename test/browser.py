import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1440,'height':1000})
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto('http://127.0.0.1:8765')
    page.locator('#sku-count').wait_for()
    assert page.locator('#sku-count').inner_text()=='12'
    assert page.locator('#inventory-body tr').count()==12
    page.locator('#search').fill('Birch')
    assert page.locator('#inventory-body tr').count()==1
    page.locator('#search').fill('')
    page.locator('#add').click()
    for key,val in {'id':'SP-999','name':'Test material','location':'X1','quantity':'3','minimum':'5','cost':'2.50'}.items():
        page.locator(f'[name="{key}"]').fill(val)
    page.get_by_role('button',name='Save item').click()
    assert page.locator('#sku-count').inner_text()=='13'
    page.reload()
    assert page.locator('#sku-count').inner_text()=='13'
    page.get_by_role('button',name='Reorder alerts').click()
    assert page.locator('#inventory-body tr').count()==4
    page.get_by_role('button',name='Activity').click()
    assert 'Added Test material' in page.locator('#activity-list').inner_text()
    page.on('dialog', lambda d: d.accept())
    page.locator('#reset-demo').click()
    assert page.locator('#sku-count').inner_text()=='12'
    page.screenshot(path='/tmp/stockpilot-desktop.png',full_page=True)
    page.set_viewport_size({'width':390,'height':844})
    page.screenshot(path='/tmp/stockpilot-mobile.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
    assert not errors,errors
    print('PASS: search, CRUD creation, persistence, alert filters, activity, reset, desktop and mobile layout.')
    b.close()
