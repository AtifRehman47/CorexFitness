function select(button) {
          let card = button.parentElement;
          let cardText = card.innerText;
          alert('plan selected successfully');

          message(cardText)
        }

        function message(planName) {
               let phone = '923020252321'
                let message = `Hey, I am interested in this plan:\n\n${planName}`;

                let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');

        }