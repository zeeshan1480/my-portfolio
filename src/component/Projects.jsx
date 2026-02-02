import React from "react";

function Projects() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap w-full mb-20">
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900">
             OUR PROJECTS
            </h1>
            <div className="h-1 w-20 bg-indigo-500 rounded"></div>
          </div>
          <p className="lg:w-1/2 w-full leading-relaxed text-gray-500">
            Built a fully responsive personal portfolio using React and Tailwind
            CSS. Showcases my projects, skills, and contact information with
            smooth animations, SEO optimization, and fast load times, delivering
            a professional, user-friendly experience across desktop and mobile.
          </p>
        </div>
        <div className="flex flex-wrap -m-4">
          {/* Project 1 */}
          <div className="xl:w-1/4 md:w-1/2 p-4">
            <div className="bg-gray-100 p-6 rounded-lg">
              <img
                className="h-40 rounded w-full object-cover object-center mb-6"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4fNzdIbd15HBrfqzZaITo0Sy-N18-f0BFzw&s"
                alt="content"
              />

              <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
                SUBTITLE
              </h3>
              <h2 className="text-lg text-gray-900 font-medium title-font mb-4">
                E-Commerce Platform{" "}
              </h2>
              <p className="leading-relaxed text-base">
                Developed a scalable online store with React, Node.js, and
                MongoDB. Includes product catalog, shopping cart, secure
                checkout, and admin dashboard, with responsive design and
                optimized performance for seamless shopping experience.
              </p>
            </div>
          </div>

          {/* Project 2 */}
          <div className="xl:w-1/4 md:w-1/2 p-4">
            <div className="bg-gray-100 p-6 rounded-lg">
              <img
                className="h-40 rounded w-full object-cover object-center mb-6"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbHydlTERilBz7LNh4UIfIwokgaIZTcSoNLw&s"
                alt="content"
              />
              <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
                SUBTITLE
              </h3>
              <h2 className="text-lg text-gray-900 font-medium title-font mb-4">
                Portfolio Website
              </h2>
              <p className="leading-relaxed text-base">
                Built a responsive portfolio using React and Tailwind CSS.
                Showcases projects, skills, and contact info with smooth
                animations, SEO optimization, and fast, professional,
                user-friendly experience across devices.
              </p>
            </div>
          </div>

          {/* Project 3 */}
          <div className="xl:w-1/4 md:w-1/2 p-4">
            <div className="bg-gray-100 p-6 rounded-lg">
              <img
                className="h-40 rounded w-full object-cover object-center mb-6"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfcLuH4qyL7C_FWs_30yqHvqaJXAeBXYjEUw&s"
                alt="content"
              />
              <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
                SUBTITLE
              </h3>
              <h2 className="text-lg text-gray-900 font-medium title-font mb-4">
                Blogging Platform
              </h2>
              <p className="leading-relaxed text-base">
                Created a dynamic blog system with Next.js and Firebase.
                Features publishing, commenting, search, responsive layouts, and
                SEO optimization to engage readers and provide a smooth content
                management experience.
              </p>
            </div>
          </div>

          {/* Project 4 */}
          <div className="xl:w-1/4 md:w-1/2 p-4">
            <div className="bg-gray-100 p-6 rounded-lg">
              <img
                className="h-40 rounded w-full object-cover object-center mb-6"
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUSEhAVFhUVFRURFxYVFRUVFRUQFRYWFxUVFhUYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy0lHyUtLS0tLS0tLS0tLS0tLS8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS4tLS0tLS0tLf/AABEIAJ8BPgMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAGAAIDBAUBB//EAEUQAAIBAwIDBQUFBgQEBQUAAAECAwAEERIhBTFBBhNRYYEHIjJxkUJzobGyFDRSYsHwIySS0XKCovEVM1Nj4UNUo7PD/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAEDBAIF/8QAKhEAAgICAgIBAwMFAQAAAAAAAAECEQMhEjEEQXETIlEyYfBigbHR4TP/2gAMAwEAAhEDEQA/APHYkrQtYM1UjrWshV4K2ZcsmkaFnw4HmK0P/ARipOHVvRcq9CGKNHi5vInF6YJXHBcVj3fDsUc3oobvxUsuKKNHjeRN9gjdW2Krota92Kz0XesEo0z2IytFq2gzW3Y2GaoWIok4cK0YYJmLycrXRYt+BAipJOAAdK3OH1auxtW5Yo10eLLysnKrAO94UBWFd2mKN+IChq/Ws2XGken42aT7BmRcGpLeHJp92tWrJaypbPRcvtsuWVhmt6z4KDUHD1on4eK2YsUTyfJzyXRRXs6PCql5wYCjQAaayOICrvHGjBj8mbl2Ad7ZYrGuIsUXcRUUN3i1iywSPb8fI2jK0HOK0rOxzUMC71u8OTep442y2XI4osWPBs1vWnZ8eFbXBOz0pI1LpGtYiW5hmXWNvDTv6iiyz4SimLKMQ4DFmwsZzGXCjG56ZOelbEoRPGy5Ms3oApOCAdKyrzh2OlejcejX3CAgDRg5j2VmDMCQPTHpQrexVVRUlZnWaUZ02A95bYrJmTFFt1as5IVSTgn3QScDcnA6ClxPsPdRQtPMEiRVLASOod8dEQZJPkcVlyQPWw5dAXipIxvTGrX4DaazrYZCYAB5M5zpU+WxJ8hjrUYxt0apyqNk78BmQx6kx3iLKu4P+G2dJOOROOXOiG07EOYe+Z0AzgKzhGPmAQdqmvuMC2iMCorXD+88re8Y1I2RegbrtyGB8huCOSQ4UM58ACxrSopGFyk9m23YiZlZo0YhRkkYYY9N/pmhqexKNhhvRTwye9sCswDIpbSQT7rHGdLJnbYHmK0O2Kx3Jjngjx3qhtI/9XOHUev4ihwTOVka7YBNFUTgVo8UsZIZDFKpV12KnGRkZ6fOqTiuGi8WQhc0Q9gocXLH/wBlv1x1jRJRN2KTFw33TfrSuZR+07jOpI8/SStKzlrFYVPDKRWeMqZrnC0GVjcgda24LwY50B294RVscS862wzpI8zL4jkwpvbkeND17cVTl4kT1qnJcZrjJmT6K4fFcextzJVHXg1cIzTWgFZGmzfGlos2ctEFhcChZdqsw3ZHWq458SGbDzWj0Syux41buLoEUCWvEj41ox8Rz1rbHMmjyMniNOy3f3FDt9NWhdTZrEu6jlkbfHx0ULh96sWklVWjzVm3jrKuzfKqCCwnoksLihOz2rSW70ituOVHl58XLoMjdjHOsq+uhQ7NxY+NUpOIE9a7lmRDH4TTsuX89D93LVx3JpW/DGldURSzMQqgcyx2AFZpty6PSxpQWzMhetzhk24rWh7CSqGNw6W4XSPfyzMWBI0BMhtlbqORok4L2Kij7zvh3joZtKtKIIikUkUYdnxkA63PPoKUIOOxZckZKkE9n2khEUY1anaDLBdytyqRxoD6KT61ZsrmSQoYrf341RCzNtkJp06SQBnfbnQ/YW4WdDBGA5sXmjCZYG5zIFKk/EcA48cCtPiHHUhh1XILTRi0Zk1hW/aAJSNfU4GjOPGr6XR58oSk+/587/wWprGWR4e8YBZcgaRgRomSRp5DbNR33DkigdxEjENcIXlk0hRGxVdKDGpiPxFYc3tAiEWPidok3AwEmLyd6N/FGHLNZnEu3kcisv7JG3vzOjSktpEzasaBgZG2+TypubCPjpW/f7/2+f4wzmsYGkkkiCpJFaukqDA1LJb6kkAHmdJ9K8+7VXBbhVmxYk99cjJOSdx1NYd72iuHkaXvCrMghJT3cxhQmNuhAFYMjk7E/LyqUpaNmPFuysaM+zarGiswz3cT3RHQkkhQfRE/Gg4LRnw+PMUwH2rSIj5JjV+lq4xLZXO/tIbG4At5blo0klM6pqkXWAGSRyQp2ySo55qCTj9ww0mVgv8ACmI1/wBKYFa/AOHI9sySd4oaZJE0RmRn0LIrAKDt8Q35dK1YOzES7iynbrm4ljt0+eOePWtFMyOcfwYEb5sXJ/8AuY/xjkq7YSn9iBz8MrgHw90Hb1Nal5b2xiaGWa1gXIcC3d5pO8UELr2OobnqKx7oiFIbc74DzSdMKd9x44wKfRzV6MLjsxaeQsSSW3JOTnaqRaq9xdamLHmSW9Sc1CZTUHNGtY9F5JQKIuxEubhvum/XHQer0T9gG/zLfct+uOuZS+07hjqSYEV1abmnKazmwkBpZrgrtAjhropV0UUBKlPpqCpMV2kcNkTimhakYVwUqHZJEKvwiqUNadsKrjRnysRQ1UmjrVIqrMtUlEjCZm93U0MVSaasQiuFErKbo6kZrkgq4q0yRKpxIKezLkjNWOFWWuVFKlgWGQDjKjc79NutSMtbHZkjVJscsgiGOneuqN/0lh61yoKzuWRpFqKGAjSVkAIKo5VRC0g6bjIHMagc8jUPAgIbuJ32RJoyWIOAuoHfHXH5US8WYGFkOAFUhQ0oYjSHb3UQYXdBz5b0LcYJDFcnBwxGdtWTuR41ZozqTYT3faS3jt2tVllbEaxh4lVRJ/5pYEybqmZAOWTg1hXvb6UuGEMR/wABbdhIveKxDB2k07DJYA43G1D85rOlqUpFscF7NPiHa28kVUM7BFJZVTEaq2SQV0gctR+tZRmZslmJJO5OSST50xhmpVtX050tjxwcfWp7ZoqKQ1SfGp4x0qJF5CrWjAz/ANx866RORDKarld617+5gaKNUiKyLkO2rIffY6elZZydlBLcttzv0Hic0SQ4Mgzn0ou7PZVI5JMhBqjb+JrRz7zquckKzNv/ADeRrFWJIN5AHl/9PmiH/wBz+Jv5OQ+14U39umV1nJPvZIY4OoD3SCOWMbacYxtyohphkXJBj2gub2AaLe6d7VfdjeI6QI/shioBB8zzoOuruRzl3Zj4sSx/Gtfh/Gwh9yRoT1UAvET5b6k+W9S3fG9R1NPDqxjUkLs+PLWAPxqra/JnSafRP2dsIbdkuL0FvtRwLgu7811DoM425+Pnh9ouJZd/45G1Pg5CLnKxA9cbZ+Q8Kr3vGdz3erUdjI5zJjwXGyD5ZPnWKz1Kc1VI0Y8Tu2P1UtVR6q5mo2aKJQaJ/Z6f8033L/rioUBoo9nZ/wA033D/AK4qG9DitgeTSDU2lUypMHp4aq4NPU00xUS5rqmmCnimImR6f3oqvXRXVnFErPTCabmlmgZYher8FyBWSpqVXrqMqJThZsm7FRPNWeHroau+ZL6VFnvKkjmqnrrhalyHwNZLsUnuhWR3lIy119QX0S9JPWp2amJdo1ClpFATUcDWjK4389OPWh0PViyvDG2oAHYggjOx2PyPmNxQp7CWPVB/c8TgkQRxQlTzmLKR3aKdwGZjliMjkPirB4ncJLI5j2bJ9wnORknCHqRyx1xt4VSvu0LOuAX2G2pgQD4gADJ8CeVYKSb11LKvRKGD8mkzEkJ1bp4Gq6Qs8gjVSWJ0465rZ4PidyXIDqNKyHYFm2USev2vrnpsdk+Em3vJGmKkQatbAhh5kN/Xzo42duSjYT9k+w0cSCSYBn8TuFPgo6/P8q2+J3tlAo7xwAToGw54J8fKgBeN8Q4lM0FrkITnY6dEY295/sj8TWvD7HpSVMt2hz8WkNkbdCee/jiu3JIj9Ny3Iyu0PZdSDcQMGDEt7pyCeePFT5H0oNMx1HI35EeI8KLuwMrw3j2c7YX342Q8jIp5Dw6n0p3aLs/El4O9lMULFtUgXUQQCVOkeO31NJq1aHF8XxYM2dkzPhVyOrHZVUj4mbkPM1JdTpACkO7gHMuMHG2oR9VBB58zvyG1XhOXt2hRCiAd5Hnm4BI1FvtHUPkM7YrBlOrB8Rk/Mc8+hPPw51xLSKw29mZJIc70lkrjDB/D1FQ5qFmurLrT8j/e39irHCbbv5Vi7xY9Rxqc4UfM9KzM7fI/n/2pmafM54Fi8j0OyZB0kjIOQcdQagzTTmuVw3sokO1UtVMzXM0rHRJqoq9m5/zb/cP+uKhHNFns1P8Amn+4f9cVJvQ0tgjSptKkdD6cDUea6DQBMDTg1Qg10GnZzRMGruqoc13NOwol1UtVRZpZosVEuqnBqhzTgaYmicPXddQ5ruqnZzRLqpa6i1UhvyosOJIXpuqr/DOFvI4AQtkjb/ervbqOBLkJCqgpFGs2jZf2nfVgDYbFM46g+dc87dFHiajyZiB6kQMeSk/IE/lVYNR9wbhyKulDbMQoJa4lMSESZClBkEvgE5PwjTVYR5GfJLiBlsAWAY6QSAT4DPOrnErVIpykcqzINw4BwRjwO9TcftQP8QDHvMh31e8pI+Lry59QVrJtm3Py/vlQ9aBbVl+NsQEg4LyAeijP50ay8Nkg4Q0hIBlZM77mNsbD/p2oMSJ3gTSpbDSOcDOFUAsxxyAHWvTO2xxwqADlqTP+n/tVsZmzPa+SaC+Xg3CY3VQbm6GvccsjIJHUKpXbxb50N9nPalcQmV5+8uGfAUNJpRMZJOkKd+XLFGfbPh1vNdW0dw3urbaoYi4jWeXVjuzIdkyAvzrBsuGxdza200Eeh/2u6lDSd13Kd4sayCTxUIQBvnNFDTXsEOKcTuLy4k4ikAQRmNnKZ0q2QiE5O5Jx9K9T4rEl1YFwBmSLIPX4dS/nWdYWkCcFv1gbXEJJNEhGGcKIypO3Q1d7JNnhsef4MemGFdwXollfTR5FwCQiYKTsysu58tX5ioZ0xqXf3XZds9cjqPPxrvDwRdLt9sj03pXpOuT7xf6ef9DUX0al+obf8QiaBYxbhZFYuZc7srAHSRy2rGA35iu3WNW3LA+mBUSmoylZojGkWII9R0qCScAADJJyAAB470Q8L4CGOlYjPIPiGoiFD4My7yHxCkDzNVuz1r7urOkuGGr+CBMd648znSP+atGW6mulaK0XuraJV1ksEBzsDI3XJ2CjPqapCKq2SySd0jXveCJHErftnD1ckBoVihZkztuWy3h9ayuKcIaMZuLRCnSW29xgP4tPwMPQfMVkngJxj9piz8psfXu6v2pu7BVkyslu7FCA2qJmAyVIOCj4Oc4B+dd/KJr+mWzB4lwzuwJEcSRMcLIBj3ueh15o/kfQms7NegXNpCB38QLW9wvvp4YzqGOki7kHxXwagnitkYZWjJzg7MOTIRlWHkVIPrUckOO0aMWTloq5ot9mf70/3Df/ALI6EaLfZl+9P9w3646kyyBGlSpUDFSrmaWaAHZroNMzXc0APzXc1HSzQKiTNLNR5ruaBEgNOBqIGnKadhRJThT4rYnn7o8/9qv2yxjxPnilyBQsr21mzdKJOFdnGb3jhUALM7bKqjmSadwW7j7xU7o4J3Ynp5DFW/aHYXyrsAbMYI7nOB4GYc8+Z92uabKaiZd52oEKGGzBU8mnI98/dj7I/m5/KhYt69d+ZNMzXNVdqkTk2+yVTRH2oIEkoTGkNBpxy09zQwpo74H3M0Wo2onKpGkim47lg6lgrp/ECpAI6YquPejPl1TKRZBBOzgNpuDhNRU+9jLbdNh9axl4rp+CCFfmms//AJC1afaN1RSigAu7ucHUASQxUN9oKAi56nVQ2o33pzbToMcU1bNde0Nxo0CVgu4IU6AVYYZSq4GMdK9H49drJwNGOcju8Y3wwwDny2NeSsMEj6ePrRn2Lv8AvUNpMx7pwwXwDHOT57n8K7xSt0yWfGklJFcR8Q4u+qOMydzHHFgMoVFAwPiI+IqxJ8c1FxyyvpbiKzkjBkgjS2VIve90ZYZIJBb38k8q2OxF6/Cr9xOCIWDRO2DpxgtG2fmv4mjeX2ucPVS6QymQj4dCKSfAvnlRX5Hf4Kna+IcO4NHZagZZiFbHU6tchHiB7q+orRidbXh6I7AFYs77bhcH8Sa80vuI3nErtLh1Kpq9zA/w0RCCQuefMfMmiL2qcbhNtbxIQZSC8mM+6OQQj55PoPGqRlSbZCcOUlEF7DtLLPPH3ixERxiMZhjzojU6fexqz61DPxOImQtaxn/ExlGlQ7epHSh6Ae6xBxnC+pOT+AP1qfGFUHrlseOrYfn0+tQ5ujX9JJksstmTvHOmw+GSOQch0ZVP401LS1b4bpl8pICPxjdvyrJlOWOPH8OlXeJcImtwjSppEiCRDn4kPXauLvdFeNewojtlW2uSCGEdtAisuoKTKwckZAO5fkR0oh9hso1XStEZEKR6gFD4AZsZQ/EN+maxOzt0ZLWa1AH+Zt49OeffWxYKB88L9RWx7CxJ31wI5Ard2p0suoMA24IyCMeIPWre0ZndSX7npx4fw7OTaRj527g5+Wj50Fe2p0/YoVihKIs3PR3a5KNsFIBPzxXo7S3QIGiEnB/+q65G2Tp0Hy+tee+25ZjZRtKYwO+ACJqO5R9y7Yz8gBzrqXX/AEjD9S/1QAdjZi9rcxHfu9FwvkeTfXSlZPaaL3IW6gSwH5Qv7n/Q6j0rc9mt7HDHeM6ai0IhUY21OTg7+en61k8e41BJbrAsBEqTyyGbVkNG/wBnT05L/p864f8A5qzRFP6roGaLvZl+9P8AcN+uOhGi32Y/vT/cN+uOspsQJVw12m0wFXKVKkAq7XKVFgdzSrqoT0qZLfxosCCpFjJq2kIHSpO786LGQ29uM771sIqgf7bVUsodTYPKtS4sSF9zc+FCAzXG+1TW5QfEpPyJFVe9YHBUj5g05Z1PUUjpRDXsVwSK5LAsyN9kg5wemQRvWnHxu4tJGgmG67HPVehHiCKD+zXGjBIHVsgHcA16hf2sfFLbVFpFwikxsTjJ/gc/wn8DvTS/Adfq6BvjHZSzv0MtqyQXG5K8opT/ADKPhbzHqDXl3EbCWCRoZkKSIcMp6eB8wfGiTh3FHimIwUkjYq6NzBU4I+ooy7fcI/8AEbOO+t01TwjTIF+J4cEnA+0VO+PAmhOxThW10eQ1dsOJPEGChTqxnUoPLPI8xz9aoA13NdJtdE2k9M07UPczKpdQzkICxCqvgPBRUXEbQwStGxBZCVJB1DbwI5/On8H4XJOwVAck6RgZJY8gB4+oAqTi3B5ISdYbbnqUqw+YydvME13TauidpSqyGC3MjLjrsSdgMbkk+AAJJ8BV6440wMSRt/hwlu72AOWILuTz3IBx02qCWTuozEfjcAv/ACKcEJ8+TH/lHjWcr9fSjlXQceXZ752Z4la3lsqPpc6Qr5AzqA5EH1x+FOXsDw4Nr7tPHBLkf6TtXhVjfyQkNG5U+IPT+tEA7eXoXHeqduenf860LNF9mOXjTT+1np/bTjMVnAFjUYOUGAAc45D+EYzXlXFYY5oRMsjtPqbvoyNkUkCNlOPeB5Hw92sfiHF5p2zLIzdRk7D5DkKdaXxjYOo94Ajf4dB2IYdeox5+QriWVS16K4sDgr9kYjOpYx05/wDEfi+gwKnuJ9z5f02H4k/6avXVmqoJU+GQHGdzHgZZGP8AEM8/tAg+RxLhunrjz+yPQfiTUnovF8iB0wadLcOwAZiQNgCScDwFNORzHPoetSwOA2dCtsRpbPMgjIwRyzn0rgoa3Zy70lUzhg3eRn+fGkr6gfVQOtb/ABDh0kjftdixWX4pI0Yq4fq8RGMg9Rz5/IAjnf5bfSia07RoIMFGNyJAe9DYUwhdwwH28/a67ZzVsc1VMhlxyvlEunt9xaM6DcyAjbDhSwP/ADLmoy3EuJsO/ldo1OS8hIiTxIGwJ8gM1r8M9qLIgSSCOTHJpIxI2/8ANlfyrL7S+0CW6I9wKANICjQmP+EE59TXVx9snU/UaZo9rb60t7aG3tMllUh3OAZJTzbHUDffxwOhrznNSzzM51Mcn++XgKiNRyT5M04sfBfucov9mH70/wBw3646EQKLvZj+9v8AcN+uOpFARNcpVygBUqkSEmrUNtQMggti3kK0lsEA8/OnwwY3rsj00BAYwK6FqN5N6cklIQ7TSprS1A01MC7DNpORVz/xKouD8Anud1GhP43BAPkBzNGHBvZvGcGe6c9cRqF5fzNn8qYzF4bxKMgrKAykbhhkGrVt2JjvQz2jd2w30NlkPyPNfxpt12N3JhuBpyQBIMHTnb3l8vKrfYDi/wCzzGKTY5x60kxtaIbr2Z3UELzrMjlFLmMKw1KBkgMeuB4VT7F9pmgmVlPuEgMD0zXoPtL7UfstvoRSWuEZUb7KgjDEnxAbYV4nw58Ej5EfMUS10ODvQee2S0VLi3u49jcIxbHWSPT73zKuo9Ko9iu2/wCyviQsIyQx0jVpYdVH4Y860vaQnecNsZ8nKsyekiA//wAjXmWaH3Yk3G0aXaC+Se5mmjjEaSSM6oPsqTtt08fWs+m5pZpnIZWSKLQd3OI9QOt2VhjDKGQaATgs6745LXODWzoSC8cqHGlkkD6ZcEqCh3UMFZd1548Kl4MLeSyRJpu6AeaIuEMhBZoZIyyrvpPduM+VaA4AbFhi5glY3FoVVWOsEMXGuJgCAVIPrWpLpmJtbXuwDu1IkYEknUdz135+tROen9/3zq7xc5mYgc9GAPFlXl9aoOCDgjBBwQeYI8RWaWma47R05Gx2/vwp7L5fnTlmB2Yf7f7j+9quRy6RheXP7Lf1B/ChIG6KkUTE7L9B/U1fhtwnxbtzAHIeJJ/qaje5bOC2Bv4LuMdd6habw3+unI8c7sfnXWkcO2bqXcUSaXPeGbSzafsKDlWXzXJIzz3zsaxOJWxR+YI2YMOTq24kHkfwORVWZ8nnz3zWjwuTvQLdjuT/AITHksjc0P8AIx+hwfGm5ctAo8djOL8Ze4EfeKo7pBGCqhcqOWrHM+dZlHHAOyveMyosTFAWeWdytvGV5oNP/mMM4yTp8jzp6cK7zIjawlO47sKiNtsdJQhvWunik9s4+tBaQCV0dfpRBfcCySqRvHKu5hc6g33T9f8AhO/gTWBIMbeH59anKLj2VjNS6G1p2HCRJBLN30amLB0McO4Jx7g64rMpZpJr2dNN9CpUqVIYqLvZl+9P9w3646EaLvZl+9P9w3646QAnHATVyG0rQhtfKrkVp5UgM2K1q0lvirxgxTkjp0FlUx7VQuozRGltkVS4loiXU/XkBzPypgCsjYO9OR6ZcXBY8gB0A6f71DSoZdVQTguB8t62+EiBCG0gnxbff5HYUL4pYoCz0yTtLCgw0g28Dk/QVk8V7fyFe7t10ryLtuxHkOgoKxSxTAvz8buG5zN6bflSsZ2zqLEkEYySaoYqxZXHdsGK6gCCVJxnHTNJji9hV2744ZYba3bdowZW8i4GlfoM+ooNViNwascQu2mkeVsZc5wOQHQDyAwPSq2KBezU4hx+eaGO3dh3cRLKoGPePUnrjJ+prLpUqAbs5SrtKgRrcBvY1LxzAmORSpwcFX+xIPkcema37XhUcJ7wXSStoymkMFTK7u5bloB5Dr1oKFXLjiczoI2kJVQqheQ0qMKCBzxjrVY5KWyM8bb0/kZd3GqRmGQM7dCANl9QAKhkYkksSScksTkknmSepptaNpwaV4JLhVzHGQHORlS3LbnXFNldJGdTiaWnw3/vwpppDHavIfSluabtV7g98IZUlMayBTko+6sPAihbYn0VFGdvX/etTs7GS7MvMKAp8JJGEan0DM3/ACiqV7N3kjOqBQSWCr8Kg9B5Vq9l2AkIz9uFvTXp/NxXcV9xxN/aT9p+Le8LaE/4EQC4B2kcD3nJHPfYfLzNLgXA4nga5ubgxRhxCmhBK7y41MNGRgBcHPnWvwyygs4JLu4thPIt0baJXYiIlAWd2Ubty2GetasUFlc2Q0B4I3nJOA03cXegBVAHvPHIucdQQOdXUXJ2zM5qMaXX5K2SGS3mk72OUarS6IILDkEYnfnsQTlTjyoa7TWB3lxh1ISXzJ+GT5nBB8wD1rU7d24t47S2VZMRI7iV0aPWZX1EKjDI0kda274WrQ21zcSMEuIXWfQAWVx7uoL/AMYU+ldSSknFnEXwakvZ5bSp0uMnHLO3y6U2sZ6AqVKlQAqLvZl+9P8AcN+uOhGi72ZfvT/cN+uOkBZjgqwqU8JUgjpiK7x12GHerOiqfFeJLAuSMsfhHifM9BQBNxC+SBNTc+Sr1Y0CX120rl3O56dAPAUr28eVi7nJ/ADwA6CoKBnMV2lSoAVKlSoAVKlSoAVKlSoAVKlSoAVcxXaVAHMVynUqAG0q6RXKAFUiTMAQGIB5jOx9KjpUAdBrpfxAP4flXAa4aAHZHh+P/wAV3WP4fqc0ylSAkZyR/TpVvg02mQAnAYFM+BOCp9GCn0qio6V3YeddJ07E1ao9O4pe2rhzIki212Y2JXBa1volKyHQfjBydsgkZ8K5bcYsbBY7eG5M+bqKeZxGRH3aAhQu+WKkhvmB4UP9n+IiRXSRdasAJUPJgMBZFP2XGwz8j41247ESP79q4kQ8gx0OPI590/MH0rVba5RRh4xT4zdGpd2MyWl0bmYSQvoe3fWshkmMgw8YJ1KCurVyqrxnhRg4Zbuz575XcKeaguuNvDG9aXAvZfcYM12VjijUuRqDMwXfSNOcA+NDXbPi5lfQNgMe70VQPdUem/08KJOotv4HFXJRj8gzSzSzXKx2bjtdrlI0WB2i72ZfvT/cN+uOhAUXezH97f7hv1x0DP/Z"
                alt="content"
              />

              <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
                SUBTITLE
              </h3>
              <h2 className="text-lg text-gray-900 font-medium title-font mb-4">
                Task Manager App
              </h2>
              <p className="leading-relaxed text-base">
                Built a web-based task manager with React and Express.js.
                Supports task creation, editing, deletion, user authentication,
                and real-time updates, with a responsive UI to improve
                productivity on desktop and mobile.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
